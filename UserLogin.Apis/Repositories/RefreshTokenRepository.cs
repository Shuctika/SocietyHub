using MongoDB.Driver;

public class RefreshTokenRepository : IRefreshTokenRepository
{
    private readonly IMongoCollection<RefreshToken> _collection;

    public RefreshTokenRepository(IMongoDatabase database)
    {
        _collection =
            database.GetCollection<RefreshToken>(
                "refreshTokens");
    }

    public async Task CreateAsync(
        RefreshToken refreshToken)
    {
        await _collection.InsertOneAsync(
            refreshToken);
    }

    public async Task<RefreshToken?> GetByTokenHashAsync(
        string tokenHash)
    {
        return await _collection
            .Find(x => x.TokenHash == tokenHash)
            .FirstOrDefaultAsync();
    }

    public async Task RevokeAsync(
        string id)
    {
        var update =
            Builders<RefreshToken>
                .Update
                .Set(x => x.RevokedAt, DateTime.UtcNow);

        await _collection.UpdateOneAsync(
            x => x.Id == id,
            update);
    }

    public async Task RevokeAllForUserAsync(
        string userId)
    {
        var update =
            Builders<RefreshToken>
                .Update
                .Set(x => x.RevokedAt, DateTime.UtcNow);

        await _collection.UpdateManyAsync(
            x => x.UserId == userId,
            update);
    }
}