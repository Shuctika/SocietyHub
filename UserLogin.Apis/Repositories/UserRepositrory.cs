using MongoDB.Driver;

public class UserRepository(
    IMongoDatabase database)
    : IUserRepository
{
    private readonly IMongoCollection<User>
        _users =
            database.GetCollection<User>(
                "Users");

    public async Task CreateAsync(
        User user)
    {
        await _users.InsertOneAsync(user);
    }

    public async Task<User?> GetByIdAsync(
        string id)
    {
        return await _users
            .Find(x => x.Id == id)
            .FirstOrDefaultAsync();
    }

    public async Task<User?> GetByEmailAsync(
        string email)
    {
        return await _users
            .Find(x => x.Email == email )
            .FirstOrDefaultAsync();
    }
    public async Task<User?> GetByEmailAndSocietyIdAsync(
        string email,string societyId)
    {
        return await _users
            .Find(x => x.SocietyId == societyId &&  x.Email == email)
            .FirstOrDefaultAsync();
    }

    public async Task<List<User>>
        GetResidentsAsync(
            string societyId)
    {
        return await _users
            .Find(x =>
                x.SocietyId == societyId &&
                x.UserRole ==
                    UserRoles.Resident)
            .ToListAsync();
    }

    public async Task<List<User>>
        GetStaffAsync(
            string societyId)
    {
        return await _users
            .Find(x =>
                x.SocietyId == societyId &&
                x.UserRole ==
                    UserRoles.Staff)
            .ToListAsync();
    }

    public async Task<List<User>>
        GetUsersBySocietyAsync(
            string societyId)
    {
        return await _users
            .Find(x =>
                x.SocietyId ==
                societyId)
            .ToListAsync();
    }

    public async Task UpdateAsync(
        User user)
    {
        await _users.ReplaceOneAsync(
            x => x.Id == user.Id,
            user);
    }

    public async Task DeactivateAsync(
        string userId)
    {
        var update =
            Builders<User>
                .Update
                .Set(x => x.IsActive,
                    false);

        await _users.UpdateOneAsync(
            x => x.Id == userId,
            update);
    }
    public async Task<List<User>>
    GetStaffBySocietyAsync(
        string societyId)
    {
        return await _users
            .Find(x =>
                x.SocietyId == societyId &&
                x.UserRole == UserRoles.Staff)
            .ToListAsync();
    }
}