public interface INotificationRepository
{
    Task CreateAsync(
        Notification notification);

    Task<List<Notification>>
        GetByUserIdAsync(
            string userId);

    Task<Notification?>
        GetByIdAsync(
            string id);

    Task UpdateAsync(
        Notification notification);
}