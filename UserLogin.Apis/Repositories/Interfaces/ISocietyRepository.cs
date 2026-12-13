public interface ISocietyRepository
{
    Task CreateAsync(
        Society society);

    Task<Society?> GetByIdAsync(
        string id);

    Task<Society?> GetByCodeAsync(
        string societyCode);

    Task<Society?> GetByAdminIdAsync(
        string adminUserId);
    Task<Society?> GetByAdminEmail(
        string adminEmail);
    Task UpdateAsync(
        Society society);

    Task DeactivateAsync(
        string societyId);
}