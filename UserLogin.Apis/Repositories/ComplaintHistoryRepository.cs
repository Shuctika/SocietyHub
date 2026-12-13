using MongoDB.Driver;

public class ComplaintHistoryRepository(
    IMongoDatabase database)
    : IComplaintHistoryRepository
{
    private readonly IMongoCollection<ComplaintHistory>
        _history =
            database.GetCollection<ComplaintHistory>(
                "complaintHistory");


public async Task CreateAsync(
        ComplaintHistory history)
    {
        await _history.InsertOneAsync(history);
    }

    public async Task<List<ComplaintHistory>>
        GetByComplaintIdAsync(
            string complaintId)
    {
        return await _history
            .Find(x =>
                x.ComplaintId == complaintId)
            .SortBy(x => x.CreatedAt)
            .ToListAsync();
    }
}