using MongoDB.Driver;
using UserLogin.Apis.Models;

public class NotificationRepository(
    IMongoDatabase database)
    : INotificationRepository
{
    private readonly IMongoCollection<Notification>
        _notifications =
            database.GetCollection<Notification>(
                "Notifications");

    public async Task CreateAsync(
        Notification notification)
    {
        await _notifications
            .InsertOneAsync(
                notification);
    }

    public async Task<List<Notification>>
        GetByUserIdAsync(
            string userId)
    {
        return await _notifications
            .Find(x =>
                x.UserId == userId)
            .SortByDescending(
                x => x.CreatedAt)
            .ToListAsync();
    }

    public async Task<Notification?>
        GetByIdAsync(
            string id)
    {
        return await _notifications
            .Find(x =>
                x.Id == id)
            .FirstOrDefaultAsync();
    }

    public async Task UpdateAsync(
        Notification notification)
    {
        await _notifications
            .ReplaceOneAsync(
                x => x.Id ==
                     notification.Id,
                notification);
    }
}