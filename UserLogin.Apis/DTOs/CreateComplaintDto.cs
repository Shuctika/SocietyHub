public record CreateComplaintDto(
    string?CategoryId,
    bool IsOtherCategory,
    string? CustomCategory,
    string Description
);

