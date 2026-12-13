public class ComplaintService(
    IComplaintRepository complaintRepository,
    ICategoryRepository categoryRepository,
    INotificationService notificationService,
    IUserRepository userRepository,
    IComplaintHistoryRepository complaintHistoryRepository,
    ICacheService cacheService)
    : IComplaintService
{
    private readonly IComplaintRepository
        _complaintRepository =
            complaintRepository;
    private readonly IUserRepository _userRepository=userRepository;
    private readonly ICategoryRepository
        _categoryRepository =
            categoryRepository;
    private readonly INotificationService _notificationService=notificationService;
    private readonly ICacheService _cacheService=cacheService;
    private readonly IComplaintHistoryRepository _complaintHistoryRepository=complaintHistoryRepository;
    public async Task CreateComplaintAsync(
    string userId,
    string societyId,
    CreateComplaintDto dto)
    {
        string categoryName;

        if (dto.IsOtherCategory)
        {
            if (string.IsNullOrWhiteSpace(
                dto.CustomCategory))
            {
                throw new Exception(
                    "Custom category is required.");
            }

            categoryName =
                dto.CustomCategory.Trim();
        }
        else
        {
            if (string.IsNullOrWhiteSpace(
                dto.CategoryId))
            {
                throw new Exception(
                    "Category is required.");
            }

            var category =
                await _categoryRepository
                    .GetByIdAsync(
                        dto.CategoryId);

            if (category is null)
            {
                throw new Exception(
                    "Invalid category selected.");
            }

            if (category.SocietyId != societyId)
            {
                throw new Exception(
                    "Category does not belong to your society.");
            }

            if (!category.IsActive)
            {
                throw new Exception(
                    "Selected category is inactive.");
            }

            categoryName = category.Name;
        }

        var complaint = new Complaint
        {
            SocietyId = societyId,
            UserId = userId,

            CategoryId =
                dto.IsOtherCategory
                    ? string.Empty
                    : dto.CategoryId!,

            CategoryName = categoryName,

            CustomCategory =
                dto.IsOtherCategory
                    ? categoryName
                    : null,

            Description = dto.Description.Trim(),

            Status = ComplaintStatus.Pending,

            CreatedAt = DateTime.UtcNow
        };

        await _complaintRepository
            .CreateAsync(complaint);
    }

    public async Task<List<ComplaintResponseDto>> GetMyComplaintsAsync(
    string userId)
    {
        var complaints =
            await _complaintRepository
                .GetByUserIdAsync(userId);

        var result = new List<ComplaintResponseDto>();

        foreach (var complaint in complaints)
        {
            User? staff = null;

            if (!string.IsNullOrEmpty(
                    complaint.AssignedStaffId))
            {
                staff =
                    await _userRepository.GetByIdAsync(
                        complaint.AssignedStaffId);
            }

            result.Add(
                new ComplaintResponseDto(
                    complaint.Id,
                    complaint.CategoryId,
                    complaint.CategoryName,
                    complaint.CustomCategory,
                    complaint.Description,
                    complaint.Status.ToString(),
                    complaint.AssignedStaffId,
                    staff?.Name,
                    staff?.Department,
                    staff?.PhoneNumber,
                    complaint.CreatedAt
                )
            );
        }

        return result;
    }
    public async Task AssignComplaintAsync(
    string societyId,
    string complaintId,
    string staffId)
    {
        var complaint =
            await _complaintRepository
                .GetByIdAsync(complaintId);

        if (complaint is null)
            throw new Exception(
                "Complaint not found.");

        if (complaint.SocietyId != societyId)
            throw new UnauthorizedAccessException(
                "Complaint does not belong to your society.");

        var staff =
            await _userRepository
                .GetByIdAsync(staffId);

        if (staff is null)
            throw new Exception(
                "Staff not found.");

        if (staff.UserRole != UserRoles.Staff)
            throw new Exception(
                "Selected user is not staff.");

        if (staff.SocietyId != societyId)
            throw new UnauthorizedAccessException(
                "Staff does not belong to your society.");

        complaint.AssignedStaffId = staff.Id;
        complaint.Status = ComplaintStatus.Assigned;

        await _complaintRepository
            .UpdateAsync(complaint);

    }

    public async Task<List<Complaint>>
        GetAllComplaintsAsync(
            string societyId)
    {
        return await _complaintRepository
            .GetBySocietyAsync(
                societyId);
    }

    public async Task<List<StaffComplaintResponseDto>>
    GetAssignedComplaintsAsync(
        string staffId)
    {
        var complaints =
            await _complaintRepository
                .GetAssignedAsync(staffId);

        var result =
            new List<StaffComplaintResponseDto>();

        foreach (var complaint in complaints)
        {
            var resident =
                await _userRepository
                    .GetByIdAsync(complaint.UserId);

            if (resident is null)
                continue;

            result.Add(
                new StaffComplaintResponseDto(
                    complaint.Id,
                    complaint.CategoryName,
                    complaint.Description,
                    complaint.Status.ToString(),
                    complaint.UserId,
                    resident.Name,
                    resident.PhoneNumber,
                    resident.FlatNumber,
                    complaint.CreatedAt
                )
            );
        }

        return result;
    }

    public async Task<List<Complaint>>
        GetComplaintsByCategoryAsync(
            string societyId,
            string categoryId)
    {
        return await _complaintRepository
            .GetByCategoryAsync(
                societyId,
                categoryId);
    }

    public async Task AssignComplaintAsync(
    string societyId,
    string complaintId,
    AssignComplaintDto dto)
    {
        var complaint =
            await _complaintRepository
                .GetByIdAsync(complaintId);

        if (complaint is null)
        {
            throw new Exception(
                "Complaint not found.");
        }

        if (complaint.SocietyId != societyId)
        {
            throw new UnauthorizedAccessException(
                "Complaint does not belong to your society.");
        }

        var staff =
            await _userRepository
                .GetByIdAsync(dto.StaffId);

        if (staff is null)
        {
            throw new Exception(
                "Staff not found.");
        }

        if (staff.UserRole != UserRoles.Staff)
        {
            throw new Exception(
                "Selected user is not staff.");
        }

        if (staff.SocietyId != societyId)
        {
            throw new UnauthorizedAccessException(
                "Staff does not belong to your society.");
        }
        
        complaint.AssignedStaffId =
            staff.Id;

        complaint.Status =
            ComplaintStatus.Assigned;

        await _complaintRepository
            .UpdateAsync(complaint);
        await _complaintHistoryRepository
    .CreateAsync(
        new ComplaintHistory
        {
            ComplaintId = complaint.Id,
            SocietyId = complaint.SocietyId,
            Action = "Assigned",
            PerformedBy = dto.StaffId,
            CreatedAt = DateTime.UtcNow
        });
        await _notificationService
            .CreateNotificationAsync(
                new CreateNotificationDto(
                    dto.StaffId,
                    complaint.SocietyId,
                    "Complaint assigned",
                    "Complaint has been assigned to you"
                ));
    }

    public async Task StartWorkAsync(
    string staffId,
    string complaintId)
    {
        var complaint =
            await _complaintRepository
                .GetByIdAsync(complaintId);

        if (complaint is null)
            throw new Exception(
                "Complaint not found.");

        if (complaint.AssignedStaffId != staffId)
            throw new UnauthorizedAccessException(
                "This complaint is not assigned to you.");

        if (complaint.Status !=
            ComplaintStatus.Assigned)
        {
            throw new Exception(
                "Complaint cannot be started.");
        }

        complaint.Status =
            ComplaintStatus.Inprogress;
        
        await _complaintRepository
            .UpdateAsync(complaint);
        await _complaintHistoryRepository
    .CreateAsync(
        new ComplaintHistory
        {
            ComplaintId = complaint.Id,
            SocietyId = complaint.SocietyId,
            Action = "WorkStarted",
            PerformedBy = staffId,
            CreatedAt = DateTime.UtcNow
        });
    }

    public async Task CompleteWorkAsync(
    string staffId,
    string complaintId)
    {
        var complaint =
            await _complaintRepository
                .GetByIdAsync(complaintId);

        if (complaint is null)
        {
            throw new Exception(
                "Complaint not found.");
        }

        if (complaint.AssignedStaffId != staffId)
        {
            throw new UnauthorizedAccessException(
                "This complaint is not assigned to you.");
        }

        if (complaint.Status !=
            ComplaintStatus.Inprogress)
        {
            throw new Exception(
                "Work must be in progress before completion.");
        }
        
        string otp =
            Random.Shared
                .Next(100000, 1000000)
                .ToString();

        await _cacheService
            .SetAsync(
                $"otp:{complaint.Id}",
                otp,
                TimeSpan.FromMinutes(15));

        complaint.Status =
            ComplaintStatus.CompletedAwaitingVerification;

        await _complaintRepository
            .UpdateAsync(
                complaint);
        await _complaintHistoryRepository.CreateAsync(
    new ComplaintHistory
    {
        ComplaintId = complaint.Id,
        SocietyId = complaint.SocietyId,
        Action = "WorkCompleted",
        PerformedBy = staffId,
        CreatedAt = DateTime.UtcNow
    });
        await _notificationService
            .CreateNotificationAsync(
                new CreateNotificationDto(
                    complaint.UserId,
                    complaint.SocietyId,
                    "OTP Generated",
                    $"Your OTP is {otp}"
                ));
    }

    public async Task VerifyOtpAsync(
    string userId,
    string complaintId,
    VerifyOtpDto dto)
    {
        var complaint =
            await _complaintRepository
                .GetByIdAsync(complaintId);

        if (complaint is null)
        {
            throw new Exception(
                "Complaint not found.");
        }

        if (complaint.UserId != userId)
        {
            throw new UnauthorizedAccessException(
                "This complaint does not belong to you.");
        }

        if (complaint.Status !=
            ComplaintStatus.CompletedAwaitingVerification)
        {
            throw new Exception(
                "Complaint is not awaiting verification.");
        }

        var storedOtp =
            await _cacheService
                .GetAsync<string>(
                    $"otp:{complaint.Id}");

        if (storedOtp is null)
        {
            throw new Exception(
                "OTP expired or not generated.");
        }

        if (storedOtp != dto.Otp)
        {
            throw new Exception(
                "Invalid OTP.");
        }

        complaint.Status =
            ComplaintStatus.Closed;

        complaint.CompletedAt =
            DateTime.UtcNow;

        complaint.Rating =
            dto.Rating;

        complaint.Feedback =
            dto.Feedback;

        await _complaintRepository
            .UpdateAsync(complaint);

        await _complaintHistoryRepository
            .CreateAsync(
                new ComplaintHistory
                {
                    ComplaintId = complaint.Id,
                    SocietyId = complaint.SocietyId,
                    Action = "Verified",
                    PerformedBy = userId,
                    CreatedAt = DateTime.UtcNow
                });

        await _cacheService
            .RemoveAsync(
                $"otp:{complaint.Id}");

        await _notificationService
            .CreateNotificationAsync(
                new CreateNotificationDto(
                    complaint.UserId,
                    complaint.SocietyId,
                    "Complaint Closed",
                    "Your complaint has been closed successfully."
                ));
    }

    public async Task RejectCompletionAsync(
    string userId,
    string complaintId,
    RejectCompletionDto dto)
    {
        var complaint =
            await _complaintRepository
                .GetByIdAsync(complaintId);

        if (complaint is null)
        {
            throw new Exception(
                "Complaint not found.");
        }

        if (complaint.UserId != userId)
        {
            throw new UnauthorizedAccessException(
                "This complaint does not belong to you.");
        }

        if (complaint.Status !=
            ComplaintStatus.CompletedAwaitingVerification)
        {
            throw new Exception(
                "Complaint is not awaiting verification.");
        }

        if (string.IsNullOrWhiteSpace(dto.Reason))
        {
            throw new Exception(
                "A reason is required.");
        }

        complaint.Status =
            ComplaintStatus.Inprogress;

        await _complaintRepository
            .UpdateAsync(
                complaint);
        await _complaintHistoryRepository
    .CreateAsync(
        new ComplaintHistory
        {
            ComplaintId = complaint.Id,
            SocietyId = complaint.SocietyId,
            Action = "WorkRejected",
            PerformedBy = userId,
            Reason = dto.Reason,
            CreatedAt = DateTime.UtcNow
        });
        // OTP is no longer valid
        await _cacheService
            .RemoveAsync(
                $"otp:{complaint.Id}");

        // Notify assigned staff
        if (!string.IsNullOrEmpty(
            complaint.AssignedStaffId))
        {
            await _notificationService
                .CreateNotificationAsync(
                new CreateNotificationDto(
                    complaint.AssignedStaffId,
                    complaint.SocietyId,
                    "Work needs continuation",
                    $"Resident reported that the work is incomplete: {dto.Reason}"));
        }
    }
    public async Task<List<ComplaintHistory>> GetComplaintHistoryAsync(
    string userId,
    string complaintId)
    {
        var complaint =
            await _complaintRepository
                .GetByIdAsync(complaintId);

        if (complaint is null)
        {
            throw new Exception(
                "Complaint not found.");
        }

        if (complaint.UserId != userId)
        {
            throw new UnauthorizedAccessException(
                "This complaint does not belong to you.");
        }

        return await _complaintHistoryRepository
            .GetByComplaintIdAsync(complaintId);
    }
}