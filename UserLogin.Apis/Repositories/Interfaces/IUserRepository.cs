public interface IUserRepository
{
    Task CreateAsync(User user);

    Task<User?> GetByIdAsync(
        string id);

    Task<User?> GetByEmailAsync(
        string email);
    Task<User?> GetByEmailAndSocietyIdAsync(
        string email,string societyId);

    Task<List<User>>
        GetResidentsAsync(
            string societyId);

    Task<List<User>>
        GetStaffAsync(
            string societyId);

    Task<List<User>>
        GetUsersBySocietyAsync(
            string societyId);

    Task UpdateAsync(
        User user);

    Task DeactivateAsync(
        string userId);
    Task<List<User>> GetStaffBySocietyAsync(
    string societyId);
}