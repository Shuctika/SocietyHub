public record LoginResponseDto(
    string AccessToken,
    string UserId,
    string SocietyId,
    string Name,
    string Email,
    string Role
);