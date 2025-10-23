using GameStoreProjekat.DTO;

namespace GameStoreProjekat.Services.Interfaces
{
	public interface IGameService
	{
		Task<IEnumerable<GameDto>> GetAllAsync();
		Task<GameDto?> GetByIdAsync(long id);
		Task<GameDto> CreateAsync(GameCreateDto dto);
		Task<GameDto?> UpdateAsync(long id, GameCreateDto dto);
		Task<bool> DeleteAsync(long id);
	}
}
