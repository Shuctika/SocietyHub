using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

[ApiController]
[Route("api/admin")]
[Authorize(Roles = "Admin")]
public class AdminController(
    IComplaintService complaintService,
    ICategoryService categoryService,
    IAuthService authService)
    : ControllerBase
{
    private readonly IComplaintService
        _complaintService =
            complaintService;

    private readonly ICategoryService
        _categoryService =
            categoryService;
    private readonly IAuthService _authService = authService;
    [HttpGet("complaints")]
    public async Task<IActionResult>
        GetAllComplaints()
    {
        string societyId =
            User.FindFirst(
                "SocietyId")!
                .Value;

        var complaints =
            await _complaintService
                .GetAllComplaintsAsync(
                    societyId);

        return Ok(complaints);
    }

    [HttpPost("complaints")]
    public async Task<IActionResult> ComplaintAction(
    [FromQuery] string id,
    [FromQuery] string action,
    [FromBody] AssignComplaintDto dto)
    {
        string societyId =
            User.FindFirst("SocietyId")!.Value;

        if (action.Equals(
            "assign",
            StringComparison.OrdinalIgnoreCase))
        {
            if (dto is null ||
                string.IsNullOrWhiteSpace(dto.StaffId))
            {
                return BadRequest(
                    "Staff ID is required.");
            }

            await _complaintService
                .AssignComplaintAsync(
                    societyId,
                    id,
                    dto);

            return Ok(
                "Complaint assigned successfully");
        }

        return BadRequest(
            "Invalid complaint action.");
    }

    [HttpGet("category/{categoryId}")]
    public async Task<IActionResult>
        GetByCategory(
            string categoryId)
    {
        string societyId =
            User.FindFirst(
                "SocietyId")!
                .Value;

        var complaints =
            await _complaintService
                .GetComplaintsByCategoryAsync(
                    societyId,
                    categoryId);

        return Ok(complaints);
    }

    [HttpPost("categories")]
    public async Task<IActionResult>
        CreateCategory(
            CreateCategoryDto dto)
    {
        string societyId =
            User.FindFirst(
                "SocietyId")!
                .Value;

        await _categoryService
            .CreateCategoryAsync(
                societyId,
                dto);

        return Ok(
            "Category created");
    }

    [HttpGet("categories")]
    public async Task<IActionResult>
        GetCategories()
    {
        string societyId =
            User.FindFirst(
                "SocietyId")!
                .Value;

        var categories =
            await _categoryService
                .GetCategoriesAsync(
                    societyId);

        return Ok(categories);
    }

    [HttpPost("staff")]
    public async Task<IActionResult> CreateStaff(
    CreateStaffDto dto)
    {
        string adminId =
            User.FindFirst(
                ClaimTypes.NameIdentifier)!
                .Value;

        await _authService
            .CreateStaffAsync(
                adminId,
                dto);

        return Ok(
            "Staff created successfully");
    }
    [HttpGet("staff")]
    public async Task<IActionResult> GetStaff()
    {
        string societyId =
            User.FindFirst("SocietyId")!.Value;

        var staff =
            await _authService
                .GetStaffAsync(societyId);

        return Ok(staff);
    }

}