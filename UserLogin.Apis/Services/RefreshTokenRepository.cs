using Microsoft.AspNetCore.WebUtilities;
using System.Security.Cryptography;
using System.Text;

public class RefreshTokenGenerator
{
    public string GenerateToken()
    {
        var bytes = RandomNumberGenerator.GetBytes(64);

        return WebEncoders.Base64UrlEncode(bytes);
    }

    public string HashToken(string token)
    {
        var bytes = SHA256.HashData(
            Encoding.UTF8.GetBytes(token));

        return Convert.ToHexString(bytes);
    }
}