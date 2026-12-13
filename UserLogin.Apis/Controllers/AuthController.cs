using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/auth")]
public class AuthController(
    IAuthService authService)
    : ControllerBase
{
    private readonly IAuthService
        _authService =
            authService;

    [HttpPost("register-society")]
    public async Task<IActionResult>
        RegisterSociety(
            CreateSocietyDto dto)
    {
        await _authService
            .CreateSocietyAsync(dto);

        return Ok(
            "Society created successfully");
    }

    [HttpPost("register-resident")]
    public async Task<IActionResult>
        RegisterResident(
            RegisterResidentDto dto)
    {
        await _authService
            .RegisterResidentAsync(dto);

        return Ok(
            "Resident registered");
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var result = await _authService.LoginAsync(dto);

        Response.Cookies.Append(
            "refreshToken",
            result.RefreshToken,
            new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None,
                Expires = DateTime.UtcNow.AddDays(7)
            });

        return Ok(result.Response);
    }

    [HttpPost("refresh")]
    public async Task<IActionResult> Refresh()
    {
        var refreshToken = Request.Cookies["refreshToken"];

        if (string.IsNullOrEmpty(refreshToken))
        {
            return Unauthorized();
        }

        var result = await _authService.RefreshAsync(refreshToken);

        return Ok(result);
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        var refreshToken =
            Request.Cookies["refreshToken"];

        if (!string.IsNullOrEmpty(refreshToken))
        {
            await _authService.LogoutAsync(refreshToken);
        }

        Response.Cookies.Delete(
            "refreshToken",
            new CookieOptions
            {
                Path = "/api/auth"
            });

        return Ok(new
        {
            message = "Logged out successfully"
        });
    }
}