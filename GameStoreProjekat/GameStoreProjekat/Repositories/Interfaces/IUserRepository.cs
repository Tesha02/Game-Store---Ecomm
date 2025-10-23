using GameStore.Models;

namespace GameStoreProjekat.Repositories.Interfaces
{
	public interface IUserRepository
	{
		Task<IEnumerable<User>> GetAllAsync();
		Task<User?> GetByIdAsync(long id);
		Task AddAsync(User user);
		void Update(User user);
		void Delete(User user);
		Task SaveChangesAsync();
	}
}
