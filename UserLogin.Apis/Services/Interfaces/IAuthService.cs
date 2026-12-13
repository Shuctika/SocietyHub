public interface IAuthService
{
    Task CreateSocietyAsync(
        CreateSocietyDto dto);

    Task RegisterResidentAsync(
        RegisterResidentDto dto);

    Task CreateStaffAsync(
        string adminId,
        CreateStaffDto dto);

    Task<LoginResult>
        LoginAsync(
            LoginDto dto);
    Task LogoutAsync(string refreshToken);
    Task<LoginResponseDto> RefreshAsync(string refreshToken);
    Task<List<User>> GetStaffAsync(
    string societyId);
}