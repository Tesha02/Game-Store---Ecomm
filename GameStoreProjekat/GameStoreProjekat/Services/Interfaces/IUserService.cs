using GameStoreProjekat.DTO;

namespace GameStoreProjekat.Services.Interfaces
{
	public interface IUserService
	{
		Task<IEnumerable<UserDto>> GetAllAsync();
		Task<UserDto?> GetByIdAsync(long id);
		Task<UserDto> CreateAsync(UserCreateDto dto);
		Task<UserDto?> UpdateAsync(long id, UserCreateDto dto);
		Task<bool> DeleteAsync(long id);
	}
}
