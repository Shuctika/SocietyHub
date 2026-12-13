using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/test")]
public class TestController(
    ICacheService cacheService)
    : ControllerBase
{
    private readonly ICacheService
        _cacheService =
            cacheService;

    [HttpGet]
    public async Task<IActionResult>
        Test()
    {
        await _cacheService
            .SetAsync(
                "hello",
                "Shuctika",
                TimeSpan.FromMinutes(10));

        var value =
            await _cacheService
                .GetAsync<string>(
                    "hello");

        return Ok(value);
    }
}