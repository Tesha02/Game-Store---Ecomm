using GameStore.Models;

namespace GameStoreProjekat.Repositories.Interfaces
{
	public interface IPublisherRepository
	{
		Task<IEnumerable<Publisher>> GetAllAsync();
		Task<Publisher?> GetByIdAsync(long id);
		Task AddAsync(Publisher publisher);
		void Update(Publisher publisher);
		void Delete(Publisher publisher);
		Task SaveChangesAsync();
	}
}
