public interface ICategoryRepository
{
    Task CreateAsync(
        Category category);

    Task<Category?> GetByIdAsync(
        string id);

    Task<List<Category>>
        GetAllAsync(
            string societyId);

    Task UpdateAsync(
        Category category);

    Task DeleteAsync(
        string id);
}