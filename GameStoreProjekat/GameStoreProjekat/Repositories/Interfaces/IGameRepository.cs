using GameStore.Models;

namespace GameStoreProjekat.Repositories.Interfaces
{
	public interface IGameRepository
	{
		Task<IEnumerable<Game>> GetAllAsync();
		Task<Game?> GetByIdAsync(long id);
		Task AddAsync(Game game);
		void Update(Game game);
		void Delete(Game game);
		Task SaveChangesAsync();
	}
}
