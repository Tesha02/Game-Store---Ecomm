using GameStoreProjekat.DTO;

namespace GameStoreProjekat.Services.Interfaces
{
	public interface IGenreService
	{
		Task<IEnumerable<GenreDto>> GetAllAsync();
		Task<GenreDto?> GetByIdAsync(long id);
		Task<GenreDto> CreateAsync(GenreCreateDto dto);
		Task<GenreDto?> UpdateAsync(long id, GenreCreateDto dto);
		Task<bool> DeleteAsync(long id);
	}
}
