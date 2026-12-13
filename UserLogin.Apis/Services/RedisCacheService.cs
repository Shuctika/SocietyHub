using System.Text.Json;
using StackExchange.Redis;

public class RedisCacheService(
    IConnectionMultiplexer redis)
    : ICacheService
{
    private readonly IDatabase _database =
        redis.GetDatabase();

    public async Task<T?> GetAsync<T>(
        string key)
    {
        var value =
            await _database
                .StringGetAsync(key);

        if (value.IsNullOrEmpty)
        {
            return default;
        }

        return JsonSerializer
            .Deserialize<T>(value!);
    }

    public async Task SetAsync<T>(
        string key,
        T value,
        TimeSpan expiry)
    {
        await _database
            .StringSetAsync(
                key,
                JsonSerializer.Serialize(value),
                expiry);
    }

    public async Task RemoveAsync(
        string key)
    {
        await _database
            .KeyDeleteAsync(key);
    }
}