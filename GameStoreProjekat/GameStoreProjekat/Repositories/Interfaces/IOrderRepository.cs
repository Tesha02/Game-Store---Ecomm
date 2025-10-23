using GameStore.Models;

namespace GameStoreProjekat.Repositories.Interfaces
{
	public interface IOrderRepository
	{
		Task<IEnumerable<Order>> GetAllAsync();
		Task<IEnumerable<Order>> GetByUserIdAsync(long userId);
		Task<Order?> GetByIdAsync(long id);
		Task AddAsync(Order order);
		void Delete(Order order);
		Task SaveChangesAsync();
	}
}
