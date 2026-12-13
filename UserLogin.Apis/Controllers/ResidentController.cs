using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

[ApiController]
[Route("api/complaints")]
[Authorize(Roles = "Resident")]
public class ComplaintController(
    IComplaintService complaintService)
    : ControllerBase
{
    private readonly IComplaintService
        _complaintService =
            complaintService;

    [HttpPost]
    public async Task<IActionResult>
     CreateComplaint(
         CreateComplaintDto dto)
    {
        string userId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!
                .Value;

        string societyId =
            User.FindFirst(
                "SocietyId")!
                .Value;

        await _complaintService
            .CreateComplaintAsync(
                userId,
                societyId,
                dto);

        return Ok(
            "Complaint created successfully");
    }
    [HttpGet("my")]
    public async Task<IActionResult> GetMyComplaints()
    {
        string userId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!.Value;

        var complaints =
            await _complaintService
                .GetMyComplaintsAsync(userId);

        return Ok(complaints);
    }

    [HttpGet("{id}/history")]
    public async Task<IActionResult> GetComplaintHistory(
    string id)
    {
        string userId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!.Value;

        var history =
            await _complaintService
                .GetComplaintHistoryAsync(
                    userId,
                    id);

        return Ok(history);
    }

    [HttpPost("action")]
    public async Task<IActionResult> ComplaintAction(
    [FromQuery] string id,
    [FromQuery] string action,
    [FromBody] VerifyOtpDto? dto)
    {
        string userId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!.Value;

        if (action.Equals(
            "verify",
            StringComparison.OrdinalIgnoreCase))
        {
            if (dto is null ||
                string.IsNullOrWhiteSpace(dto.Otp))
            {
                return BadRequest(
                    "OTP is required.");
            }

            await _complaintService
                .VerifyOtpAsync(
                    userId,
                    id,
                    dto);

            return Ok(
                "Complaint closed successfully");
        }

        return BadRequest(
            "Invalid complaint action.");
    }

    [HttpPost("reject")]
    public async Task<IActionResult> RejectComplaint(
    [FromQuery] string id,
    [FromBody] RejectCompletionDto dto)
    {
        string userId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!.Value;

        if (dto is null ||
            string.IsNullOrWhiteSpace(dto.Reason))
        {
            return BadRequest(
                "Rejection reason is required.");
        }

        await _complaintService
            .RejectCompletionAsync(
                userId,
                id,
                dto);

        return Ok(
            "Work rejected. Staff can continue the work.");
    }
}