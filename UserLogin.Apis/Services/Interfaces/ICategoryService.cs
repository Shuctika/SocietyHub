public interface ICategoryService
{
    Task CreateCategoryAsync(
        string societyId,
        CreateCategoryDto dto);

    Task<List<Category>>
        GetCategoriesAsync(
            string societyId);
}