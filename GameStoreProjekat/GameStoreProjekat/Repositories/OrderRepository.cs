using GameStore.Data;
using GameStore.Models;
using GameStoreProjekat.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace GameStoreProjekat.Repositories
{
	public class OrderRepository : IOrderRepository
	{
		private readonly GameStoreContext _context;
		public OrderRepository(GameStoreContext context)
		{
			_context = context;
		}

		public async Task AddAsync(Order order) => await _context.Orders.AddAsync(order);
		public async Task<Order?> GetByIdAsync(long id) =>
			await _context.Orders
				.Include(o => o.User)
				.Include(o => o.OrderItems)
					.ThenInclude(oi => oi.Game)
				.FirstOrDefaultAsync(o => o.Id == id);

		public async Task<IEnumerable<Order>> GetAllAsync() =>
			await _context.Orders
				.Include(o => o.User)
				.Include(o => o.OrderItems)
					.ThenInclude(oi => oi.Game)
				.ToListAsync();

		public void Delete(Order order) => _context.Orders.Remove(order);
		public async Task SaveChangesAsync() => await _context.SaveChangesAsync();

		public async Task<IEnumerable<Order>> GetByUserIdAsync(long userId)
		{
			var orders = await _context.Orders
				.Include(o => o.User)
				.Include(o => o.OrderItems)
					.ThenInclude(oi => oi.Game)
				.ToListAsync();
			return orders.Where(o => o.UserId == userId);

		}
	}
}
