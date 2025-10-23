using GameStoreProjekat.DTO;

namespace GameStoreProjekat.Services.Interfaces
{
	public interface IOrderService
	{
		Task<IEnumerable<OrderDto>> GetAllAsync();
		Task<IEnumerable<OrderDto>> GetByUserIdAsync(long userId);
		Task<OrderDto?> GetByIdAsync(long id);
		Task<OrderDto> CreateAsync(OrderCreateDto dto);
	}
}
