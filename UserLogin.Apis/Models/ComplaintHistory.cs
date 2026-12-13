using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

public class ComplaintHistory
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    public string ComplaintId { get; set; } = string.Empty;
    public string SocietyId { get; set; } = string.Empty;

    public string Action { get; set; } = string.Empty;
    public string? PerformedBy { get; set; }

    public string? Reason { get; set; }

    public DateTime CreatedAt { get; set; }
}