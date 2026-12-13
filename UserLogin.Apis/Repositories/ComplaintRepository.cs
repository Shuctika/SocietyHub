using MongoDB.Driver;

public class ComplaintRepository(
    IMongoDatabase database)
    : IComplaintRepository
{
    private readonly IMongoCollection<Complaint>
        _complaints =
            database.GetCollection<Complaint>(
                "Complaints");

    public async Task CreateAsync(
        Complaint complaint)
    {
        await _complaints.InsertOneAsync(complaint);
    }

    public async Task<Complaint?>
        GetByIdAsync(
            string id)
    {
        return await _complaints
            .Find(x => x.Id == id)
            .FirstOrDefaultAsync();
    }

    public async Task<List<Complaint>>
        GetAllAsync()
    {
        return await _complaints
            .Find(_ => true)
            .ToListAsync();
    }

    public async Task<List<Complaint>>
        GetByCategoryAsync(
            string societyId,
            string categoryId)
    {
        return await _complaints
            .Find(x =>
                x.SocietyId == societyId &&
                x.CategoryId == categoryId)
            .ToListAsync();
    }

    public async Task<List<Complaint>>
        GetByUserIdAsync(
            string userId)
    {
        return await _complaints
            .Find(x => x.UserId == userId)
            .SortByDescending(x => x.CreatedAt)
            .ToListAsync();
    }

    public async Task<List<Complaint>>
        GetAssignedAsync(
            string staffId)
    {
        return await _complaints
            .Find(x =>
                x.AssignedStaffId == staffId)
            .ToListAsync();
    }

    public async Task<List<Complaint>>
        GetBySocietyAsync(
            string societyId)
    {
        return await _complaints
            .Find(x =>
                x.SocietyId == societyId)
            .SortByDescending(x => x.CreatedAt)
            .ToListAsync();
    }

    public async Task<List<Complaint>>
        GetByStatusAsync(
            string societyId,
            ComplaintStatus status)
    {
        return await _complaints
            .Find(x =>
                x.SocietyId == societyId &&
                x.Status == status)
            .ToListAsync();
    }

    public async Task UpdateAsync(
        Complaint complaint)
    {
        await _complaints.ReplaceOneAsync(
            x => x.Id == complaint.Id,
            complaint);
    }
}