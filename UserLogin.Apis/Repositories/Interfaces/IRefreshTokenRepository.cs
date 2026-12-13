public interface IRefreshTokenRepository
{
    Task CreateAsync(RefreshToken refreshToken);

    Task<RefreshToken?> GetByTokenHashAsync(
        string tokenHash);

    Task RevokeAsync(
        string id);

    Task RevokeAllForUserAsync(
        string userId);
}