 using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/categories")]
[Authorize(Roles = "Resident")]
public class CategoryController(
    ICategoryService categoryService)
    : ControllerBase
{
    private readonly ICategoryService
        _categoryService = categoryService;

    [HttpGet]
    public async Task<IActionResult> GetCategories()
    {
        string societyId =
            User.FindFirst("SocietyId")!.Value;

        var categories =
            await _categoryService
                .GetCategoriesAsync(societyId);

        return Ok(categories);
    }
}