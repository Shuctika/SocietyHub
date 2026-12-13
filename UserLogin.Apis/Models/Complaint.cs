using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

public class Complaint
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    public string SocietyId { get; set; } = string.Empty;

    public string UserId { get; set; } = string.Empty;

    public string? CategoryId { get; set; }

    public string CategoryName { get; set; } = string.Empty;

    public string? CustomCategory { get; set; }

    public string Description { get; set; } = string.Empty;

    public string? AssignedStaffId { get; set; }

    [BsonRepresentation(BsonType.String)]
    public ComplaintStatus Status { get; set; }

    public string? CompletionOtp { get; set; }

    public DateTime? OtpExpiry { get; set; }

    public int? Rating { get; set; }

    public string? Feedback { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime? CompletedAt { get; set; }
}