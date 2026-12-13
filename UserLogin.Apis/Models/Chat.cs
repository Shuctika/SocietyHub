public class Chat
{
    public string Id { get; set; } = string.Empty;

    public string SocietyId { get; set; } = string.Empty;

    public List<string> Participants { get; set; } = [];

    public DateTime CreatedAt { get; set; }
}