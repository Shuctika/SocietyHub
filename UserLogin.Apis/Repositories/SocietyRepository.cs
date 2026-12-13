using MongoDB.Driver;

public class SocietyRepository(
    IMongoDatabase database)
    : ISocietyRepository
{
    private readonly IMongoCollection<Society>
        _societies =
            database.GetCollection<Society>(
                "Societies");

    public async Task CreateAsync(
        Society society)
    {
        await _societies.InsertOneAsync(
            society);
    }

    public async Task<Society?> GetByIdAsync(
        string id)
    {
        return await _societies
            .Find(x => x.Id == id)
            .FirstOrDefaultAsync();
    }
    public async Task<Society?> GetByAdminEmail(string adminEmail)
    {
        return await _societies.Find(x=>x.AdminEmail== adminEmail).FirstOrDefaultAsync();
    }
    public async Task<Society?> GetByCodeAsync(
        string societyCode)
    {
        return await _societies
            .Find(x =>
                x.SocietyCode == societyCode)
            .FirstOrDefaultAsync();
    }

    public async Task<Society?> GetByAdminIdAsync(
        string adminUserId)
    {
        return await _societies
            .Find(x =>
                x.AdminUserId ==
                adminUserId)
            .FirstOrDefaultAsync();
    }

    public async Task UpdateAsync(
        Society society)
    {
        await _societies.ReplaceOneAsync(
            x => x.Id == society.Id,
            society);
    }

    public async Task DeactivateAsync(
        string societyId)
    {
        var update =
            Builders<Society>
                .Update
                .Set(x => x.IsActive,
                    false);

        await _societies.UpdateOneAsync(
            x => x.Id == societyId,
            update);
    }
}