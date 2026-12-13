public interface IComplaintService
{
    Task CreateComplaintAsync(
        string userId,
        string societyId,
        CreateComplaintDto dto);

    Task StartWorkAsync(
        string staffId , string complaintId);

    Task CompleteWorkAsync(
        string staffId,string complaintId);

    Task VerifyOtpAsync(
    string userId,
    string complaintId,
    VerifyOtpDto dto);

    Task<List<ComplaintResponseDto>> GetMyComplaintsAsync(
    string userId);

    Task<List<StaffComplaintResponseDto>>
        GetAssignedComplaintsAsync(
            string staffId);

    Task<List<Complaint>>
        GetAllComplaintsAsync(
            string societyId);
    Task<List<Complaint>>
    GetComplaintsByCategoryAsync(
        string societyId,
        string categoryId);

    Task AssignComplaintAsync(
         string societyId,
    string complaintId,
    AssignComplaintDto dto);

    Task RejectCompletionAsync(
    string userId,
    string complaintId,
    RejectCompletionDto dto);

    Task<List<ComplaintHistory>> GetComplaintHistoryAsync(
    string userId,
    string complaintId);
}