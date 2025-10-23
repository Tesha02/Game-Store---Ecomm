using GameStoreProjekat.DTO;

namespace GameStoreProjekat.Services.Interfaces
{
	public interface IPublisherService
	{
		Task<IEnumerable<PublisherDto>> GetAllAsync();
		Task<PublisherDto?> GetByIdAsync(long id);
		Task<PublisherDto> CreateAsync(PublisherCreateDto dto);
		Task<PublisherDto?> UpdateAsync(long id, PublisherCreateDto dto);
		Task<bool> DeleteAsync(long id);
	}
}
