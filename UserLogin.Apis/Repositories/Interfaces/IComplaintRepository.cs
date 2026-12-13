public interface IComplaintRepository
{
    Task CreateAsync(
        Complaint complaint);

    Task<Complaint?>
        GetByIdAsync(
            string id);

    Task<List<Complaint>>
        GetByUserIdAsync(
            string userId);

    Task<List<Complaint>>
        GetBySocietyAsync(
            string societyId);

    Task<List<Complaint>>
        GetAssignedAsync(
            string staffId);

    Task<List<Complaint>>
        GetByCategoryAsync(
            string societyId,
            string categoryId);

    Task<List<Complaint>>
        GetByStatusAsync(
            string societyId,
            ComplaintStatus status);

    Task UpdateAsync(
        Complaint complaint);
}