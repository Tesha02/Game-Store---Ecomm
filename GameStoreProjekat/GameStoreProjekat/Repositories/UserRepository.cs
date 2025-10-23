using GameStore.Data;
using GameStore.Models;
using GameStoreProjekat.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameStoreProjekat.Repositories
{
	public class UserRepository : IUserRepository
	{
		private readonly GameStoreContext _context;
		public UserRepository(GameStoreContext context)
		{
			_context = context;
		}
		public async Task AddAsync(User user) => await _context.Users.AddAsync(user);

		public async void Delete(User user) => _context.Users.Remove(user);

		public async Task<IEnumerable<User>> GetAllAsync() => await _context.Users.ToListAsync();


		public async Task<User?> GetByIdAsync(long id) => await _context.Users.FirstOrDefaultAsync(u => u.Id == id);

		public Task SaveChangesAsync() => _context.SaveChangesAsync();

		public void Update(User user) => _context.Users.Update(user);
	}
}
