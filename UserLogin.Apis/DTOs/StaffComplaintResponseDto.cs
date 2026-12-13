public record StaffComplaintResponseDto(
    string Id,
    string CategoryName,
    string Description,
    string Status,
    string UserId,
    string ResidentName,
    string? ResidentPhoneNumber,
    string? ResidentFlatNumber,
    DateTime CreatedAt
);