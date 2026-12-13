using MongoDB.Driver;

public class CategoryRepository(
    IMongoDatabase database)
    : ICategoryRepository
{
    private readonly IMongoCollection<Category>
        _categories =
            database.GetCollection<Category>(
                "Categories");

    public async Task CreateAsync(
        Category category)
    {
        await _categories.InsertOneAsync(
            category);
    }

    public async Task<Category?> GetByIdAsync(
        string id)
    {
        return await _categories
            .Find(x => x.Id == id)
            .FirstOrDefaultAsync();
    }

    public async Task<List<Category>>
        GetAllAsync(
            string societyId)
    {
        return await _categories
            .Find(x =>
                x.SocietyId ==
                    societyId &&
                x.IsActive)
            .ToListAsync();
    }

    public async Task UpdateAsync(
        Category category)
    {
        await _categories.ReplaceOneAsync(
            x => x.Id == category.Id,
            category);
    }

    public async Task DeleteAsync(
        string id)
    {
        var update =
            Builders<Category>
                .Update
                .Set(x => x.IsActive,
                    false);

        await _categories.UpdateOneAsync(
            x => x.Id == id,
            update);
    }
}