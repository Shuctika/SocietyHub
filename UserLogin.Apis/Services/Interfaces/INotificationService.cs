public interface INotificationService
{
    Task CreateNotificationAsync(
        CreateNotificationDto dto);

    Task<List<Notification>>
        GetUserNotificationsAsync(
            string userId);

    Task MarkAsReadAsync(
        string notificationId);
}