using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

public class Society
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;

    public string SocietyCode { get; set; } = string.Empty;

    public string Address { get; set; } = string.Empty;

    public string AdminUserId { get; set; } = string.Empty;
    public string AdminEmail { get; set; } = string.Empty;
    public bool IsActive { get; set; } = true;

    public DateTime CreatedAt { get; set; }
}