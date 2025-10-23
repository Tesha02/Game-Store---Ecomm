using GameStore.Models;

namespace GameStoreProjekat.Repositories.Interfaces
{
	public interface IGenreRepository
	{
		Task<IEnumerable<Genre>> GetAllAsync();
		Task<Genre?> GetByIdAsync(long id);
		Task AddAsync(Genre genre);
		void Update(Genre genre);
		void Delete(Genre genre);
		Task SaveChangesAsync();
	}
}
