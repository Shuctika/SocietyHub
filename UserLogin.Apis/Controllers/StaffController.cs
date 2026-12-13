using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

[ApiController]
[Route("api/staff")]
[Authorize(Roles = "Staff")]
public class StaffController(
    IComplaintService complaintService)
    : ControllerBase
{
    private readonly IComplaintService
        _complaintService =
            complaintService;

    [HttpGet("assigned")]
    public async Task<IActionResult>
        GetAssignedComplaints()
    {
        string staffId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!
                .Value;

        var complaints =
            await _complaintService
                .GetAssignedComplaintsAsync(
                    staffId);

        return Ok(complaints);
    }

    //[HttpPut("start/{complaintId}")]
    //public async Task<IActionResult>
    //    StartWork(
    //        string complaintId)
    //{
    //    await _complaintService
    //        .StartWorkAsync(
    //            complaintId);

    //    return Ok(
    //        "Work started");
    //}

    //[HttpPut("complete/{complaintId}")]
    //public async Task<IActionResult>
    //    CompleteWork(
    //        string complaintId)
    //{
    //    await _complaintService
    //        .CompleteWorkAsync(
    //            complaintId);

    //    return Ok(
    //        "OTP generated");
    //}
    [HttpPut("complaints")]
    public async Task<IActionResult> ComplaintAction(
    [FromQuery] string id,
    [FromQuery] string action)
    {
        string staffId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!.Value;

        if (action.Equals(
            "start",
            StringComparison.OrdinalIgnoreCase))
        {
            await _complaintService
                .StartWorkAsync(
                    staffId,
                    id);

            return Ok(
                "Work started");
        }

        if (action.Equals(
            "complete",
            StringComparison.OrdinalIgnoreCase))
        {
            await _complaintService
                .CompleteWorkAsync(
                    staffId,
                    id);

            return Ok(
                "OTP generated");
        }

        return BadRequest(
            "Invalid complaint action.");
    }
}