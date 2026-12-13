public class CategoryService(
    ICategoryRepository categoryRepository,
    ICacheService cacheService)
    : ICategoryService
{
    private readonly ICategoryRepository
        _categoryRepository =
            categoryRepository;
    private readonly ICacheService _cacheService = cacheService;
    public async Task CreateCategoryAsync(
    string societyId,
    CreateCategoryDto dto)
    {
        var categories =
            await _categoryRepository
                .GetAllAsync(societyId);

        bool categoryExists =
            categories.Any(x =>
                x.Name.Equals(
                    dto.Name.Trim(),
                    StringComparison.OrdinalIgnoreCase));

        if (categoryExists)
        {
            throw new Exception(
                "Category already exists");
        }

        var category = new Category
        {
            SocietyId = societyId,
            Name = dto.Name.Trim(),
            IsOtherCategory = false,
            CreatedAt = DateTime.UtcNow
        };

        await _categoryRepository
            .CreateAsync(category);

        await _cacheService
            .RemoveAsync(
                $"categories:{societyId}");
    }

    public async Task<List<Category>>
    GetCategoriesAsync(string societyId)
    {
        var categories =
            await _categoryRepository
                .GetAllAsync(societyId);

        return categories;
    }
}