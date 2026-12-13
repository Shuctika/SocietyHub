public record ComplaintResponseDto(
    string Id,
    string? CategoryId,
    string CategoryName,
    string? CustomCategory,
    string Description,
    string Status,
    string? AssignedStaffId,
    string? AssignedStaffName,
    string? AssignedStaffDepartment,
    string? AssignedStaffPhoneNumber,
    DateTime CreatedAt
);