using GameStore.Data;
using GameStore.Models;
using GameStoreProjekat.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameStoreProjekat.Repositories
{
	public class PublisherRepository : IPublisherRepository
	{
		private readonly GameStoreContext _context;
		public PublisherRepository(GameStoreContext context)
		{
			_context = context;
		}
		public async Task AddAsync(Publisher publisher) => await _context.Publishers.AddAsync(publisher);

		public async void Delete(Publisher publisher) => _context.Publishers.Remove(publisher);

		public async Task<IEnumerable<Publisher>> GetAllAsync() => await _context.Publishers.ToListAsync();


		public async Task<Publisher?> GetByIdAsync(long id) => await _context.Publishers.FirstOrDefaultAsync(g => g.Id == id);

		public Task SaveChangesAsync() => _context.SaveChangesAsync();

		public void Update(Publisher publisher) => _context.Publishers.Update(publisher);
	}
}
