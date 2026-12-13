using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

[ApiController]
[Route("api/notifications")]
[Authorize]
public class NotificationController(
    INotificationService notificationService)
    : ControllerBase
{
    private readonly INotificationService
        _notificationService =
            notificationService;

    [HttpGet]
    public async Task<IActionResult>
        GetMyNotifications()
    {
        string userId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!
                .Value;

        return Ok(
            await _notificationService
                .GetUserNotificationsAsync(
                    userId));
    }

    [HttpPut("{id}/read")]
    public async Task<IActionResult>
        MarkRead(
            string id)
    {
        await _notificationService
            .MarkAsReadAsync(id);

        return Ok();
    }
}