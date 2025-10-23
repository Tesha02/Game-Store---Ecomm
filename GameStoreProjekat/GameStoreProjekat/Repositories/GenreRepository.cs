using GameStore.Data;
using GameStore.Models;
using GameStoreProjekat.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameStoreProjekat.Repositories
{
	public class GenreRepository : IGenreRepository
	{
		private readonly GameStoreContext _context;
		public GenreRepository(GameStoreContext context)
		{
			_context = context;
		}
		public async Task AddAsync(Genre genre) =>await _context.Genres.AddAsync(genre);

		public async void Delete(Genre genre) => _context.Genres.Remove(genre);

		public async Task<IEnumerable<Genre>> GetAllAsync() => await _context.Genres.ToListAsync();
		

		public async Task<Genre?> GetByIdAsync(long id) => await _context.Genres.FirstOrDefaultAsync(g => g.Id == id);

		public Task SaveChangesAsync() => _context.SaveChangesAsync();

		public void Update(Genre genre) => _context.Genres.Update(genre);
	}
}
