using UserLogin.Apis.Models;

public class NotificationService(
    INotificationRepository notificationRepository,
    ICacheService cacheService)
    : INotificationService
{
    private readonly INotificationRepository
        _notificationRepository =
            notificationRepository;
    private readonly ICacheService _cacheService=cacheService;

    public async Task
        CreateNotificationAsync(
            CreateNotificationDto dto)
    {
        var notification =
            new Notification
            {
                UserId =
                    dto.UserId,

                SocietyId =
                    dto.SocietyId,

                Title =
                    dto.Title,

                Message =
                    dto.Message,

                IsRead =
                    false,

                CreatedAt =
                    DateTime.UtcNow
            };

        await _notificationRepository
            .CreateAsync(
                notification);
        await _cacheService
        .RemoveAsync(
            $"notifications:{notification.UserId}");
    }

    public async Task<List<Notification>>
    GetUserNotificationsAsync(
        string userId)
    {
        string cacheKey =
            $"notifications:{userId}";

        var cachedNotifications =
            await _cacheService
                .GetAsync<List<Notification>>(
                    cacheKey);

        if (cachedNotifications is not null)
        {
            return cachedNotifications;
        }

        var notifications =
            await _notificationRepository
                .GetByUserIdAsync(userId);

        await _cacheService
            .SetAsync(
                cacheKey,
                notifications,
                TimeSpan.FromMinutes(10));

        return notifications;
    }

    public async Task MarkAsReadAsync(
        string notificationId)
    {
        var notification =
            await _notificationRepository
                .GetByIdAsync(
                    notificationId);

        if (notification is null)
        {
            throw new Exception(
                "Notification not found");
        }

        notification.IsRead = true;

        await _notificationRepository
            .UpdateAsync(
                notification);
        await _cacheService
        .RemoveAsync(
            $"notifications:{notification.UserId}");
    }
}