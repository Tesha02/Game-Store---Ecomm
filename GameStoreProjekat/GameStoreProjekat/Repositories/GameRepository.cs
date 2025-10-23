using GameStore.Data;
using GameStore.Models;
using GameStoreProjekat.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameStoreProjekat.Repositories
{
	public class GameRepository : IGameRepository
	{
		private readonly GameStoreContext _context;
		public GameRepository(GameStoreContext context)
		{
			_context = context;
		}

		public async Task<IEnumerable<Game>> GetAllAsync() =>
			await _context.Games
				.Include(g => g.Genre)
				.Include(g => g.Publisher)
				.ToListAsync();

		public async Task<Game?> GetByIdAsync(long id) =>
			await _context.Games
				.Include(g => g.Genre)
				.Include(g => g.Publisher)
				.FirstOrDefaultAsync(g => g.Id == id);

		public async Task AddAsync(Game game) => await _context.Games.AddAsync(game);
		public void Update(Game game) => _context.Games.Update(game);
		public void Delete(Game game) => _context.Games.Remove(game);
		public async Task SaveChangesAsync() => await _context.SaveChangesAsync();
	}
}
