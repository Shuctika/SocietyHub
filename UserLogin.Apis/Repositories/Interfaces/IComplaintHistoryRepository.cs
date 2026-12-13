public interface IComplaintHistoryRepository
{
    Task CreateAsync(ComplaintHistory history);

    Task<List<ComplaintHistory>>
        GetByComplaintIdAsync(
            string complaintId);
}