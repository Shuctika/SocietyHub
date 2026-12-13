public class AuthService(IUserRepository userRepository,ISocietyRepository societyRepository,JwtGenerator jwt, IRefreshTokenRepository refreshTokenRepository,
    RefreshTokenGenerator refreshTokenGenerator) : IAuthService
{
    private readonly IUserRepository _userRepository=userRepository;
    private readonly ISocietyRepository _societyRepository=societyRepository;
    private readonly JwtGenerator _jwtGenerator = jwt;
    private readonly IRefreshTokenRepository _refreshTokenRepository = refreshTokenRepository;
    private readonly RefreshTokenGenerator _refreshTokenGenerator = refreshTokenGenerator;

    public async Task CreateSocietyAsync(
    CreateSocietyDto dto)
    {   
        var existingSociety =
            await _societyRepository
                .GetByCodeAsync(
                    dto.SocietyCode);

        if (existingSociety is not null)
        {
            throw new Exception(
                "Society code already exists");
        }
        var existingEmail = await _userRepository.GetByEmailAsync(dto.AdminEmail);
        if (existingEmail is not null) {
            throw new Exception(
                "Admin Email exists");
        }
        var society = new Society
        {
            Name = dto.SocietyName,
            SocietyCode = dto.SocietyCode,
            Address = dto.Address,
            CreatedAt = DateTime.UtcNow
        };

        await _societyRepository
            .CreateAsync(society);

        var admin = new User
        {
            SocietyId = society.Id,
            Name = dto.AdminName,
            Email = dto.AdminEmail,

            PasswordHash =
                BCrypt.Net.BCrypt.HashPassword(
                    dto.Password),

            UserRole =
                UserRoles.Admin,

            CreatedAt =
                DateTime.UtcNow
        };

        await _userRepository
            .CreateAsync(admin);

        society.AdminUserId =
            admin.Id;

        await _societyRepository
            .UpdateAsync(society);
    }

    public async Task RegisterResidentAsync(
    RegisterResidentDto dto)
    {
        var society =
            await _societyRepository
                .GetByCodeAsync(
                    dto.SocietyCode);

        if (society is null)
        {
            throw new Exception(
                "Invalid society code");
        }

        var user = new User
        {
            SocietyId = society.Id,

            Name = dto.Name,

            Email = dto.Email,

            FlatNumber =
                dto.FlatNumber,

            PhoneNumber =
                dto.PhoneNumber,

            UserRole =
                UserRoles.Resident,

            PasswordHash =
                BCrypt.Net.BCrypt.HashPassword(
                    dto.Password),

            CreatedAt =
                DateTime.UtcNow
        };

        await _userRepository
            .CreateAsync(user);
    }
    public async Task<List<User>> GetStaffAsync(
    string societyId)
    {
        return await _userRepository
            .GetStaffBySocietyAsync(societyId);
    }
    public async Task CreateStaffAsync(
    string adminId,
    CreateStaffDto dto)
    {
        var admin =
            await _userRepository
                .GetByIdAsync(adminId);

        if (admin is null)
        {
            throw new Exception("Admin not found");
        }
        if (admin.UserRole != UserRoles.Admin)
        {
            throw new UnauthorizedAccessException(
                "Only admins can create staff");
        }
        var existingUser =
            await _userRepository
            .GetByEmailAndSocietyIdAsync(dto.Email,admin.SocietyId);

        if (existingUser is not null)
        {
            throw new Exception(
                "Email already registered");
        }
        var staff = new User
        {
            SocietyId =
                admin.SocietyId,

            Name =
                dto.Name,

            Email =
                dto.Email,

            Department =
                dto.Department,

            PhoneNumber =
                dto.PhoneNumber,

            UserRole =
                UserRoles.Staff,

            PasswordHash =
                BCrypt.Net.BCrypt.HashPassword(
                    dto.Password),

            CreatedAt =
                DateTime.UtcNow
        };

        await _userRepository
            .CreateAsync(staff);
    }

    public async Task<LoginResult>
    LoginAsync(
        LoginDto dto)
    {
        var user =
            await _userRepository
                .GetByEmailAsync(
                    dto.Email);

        if (user is null)
        {
            throw new Exception(
                "Invalid credentials");
        }

        bool validPassword =
            BCrypt.Net.BCrypt.Verify(
                dto.Password,
                user.PasswordHash);

        if (!validPassword)
        {
            throw new Exception(
                "Invalid credentials");
        }

        // 1. Generate short-lived access token
        string accessToken =
            _jwtGenerator
                .GenerateToken(user);

        // 2. Generate refresh token
        string refreshToken =
            _refreshTokenGenerator
                .GenerateToken();

        // 3. Hash refresh token before storing it
        string refreshTokenHash =
            _refreshTokenGenerator
                .HashToken(refreshToken);

        // 4. Store refresh token hash in MongoDB
        var refreshTokenEntity = new RefreshToken
        {
            UserId = user.Id,
            TokenHash = refreshTokenHash,
            CreatedAt = DateTime.UtcNow,
            ExpiresAt = DateTime.UtcNow.AddDays(7)
        };

        await _refreshTokenRepository
            .CreateAsync(refreshTokenEntity);

        // 5. Create the response that React receives
        var response = new LoginResponseDto(
            accessToken,
            user.Id,
            user.SocietyId,
            user.Name,
            user.Email,
            user.UserRole.ToString());

        // 6. Return BOTH internally
        return new LoginResult(
            response,
            refreshToken);
    }
    public async Task<LoginResponseDto> RefreshAsync(
    string refreshToken)
    {
        var tokenHash =
            _refreshTokenGenerator.HashToken(
                refreshToken);

        var storedToken =
            await _refreshTokenRepository
                .GetByTokenHashAsync(tokenHash);

        if (storedToken is null)
        {
            throw new UnauthorizedAccessException(
                "Invalid refresh token");
        }

        if (storedToken.RevokedAt.HasValue)
        {
            throw new UnauthorizedAccessException(
                "Refresh token has been revoked");
        }

        if (storedToken.ExpiresAt <= DateTime.UtcNow)
        {
            throw new UnauthorizedAccessException(
                "Refresh token has expired");
        }

        var user =
            await _userRepository
                .GetByIdAsync(storedToken.UserId);

        if (user is null)
        {
            throw new UnauthorizedAccessException(
                "User not found");
        }

        var accessToken =
            _jwtGenerator.GenerateToken(user);

        return new LoginResponseDto(
            accessToken,
            user.Id,
            user.SocietyId,
            user.Name,
            user.Email,
            user.UserRole.ToString());
    }
    public async Task LogoutAsync(string refreshToken)
    {
        var tokenHash =
            _refreshTokenGenerator.HashToken(
                refreshToken);

        var storedToken =
            await _refreshTokenRepository
                .GetByTokenHashAsync(tokenHash);

        if (storedToken is null)
        {
            return;
        }

        await _refreshTokenRepository
            .RevokeAsync(storedToken.Id);
    }
}
