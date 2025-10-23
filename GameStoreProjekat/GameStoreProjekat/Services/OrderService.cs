using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Repositories.Interfaces;
using GameStoreProjekat.Services.Interfaces;

namespace GameStoreProjekat.Services
{
	public class OrderService : IOrderService
	{
		private readonly IOrderRepository _orderRepository;
		private readonly IGameRepository _gameRepository;

		public OrderService(IOrderRepository orderRepository, IGameRepository gameRepository)
		{
			_orderRepository = orderRepository;
			_gameRepository = gameRepository;
		}

		public async Task<OrderDto> CreateAsync(OrderCreateDto dto)
		{
			decimal totalPrice = 0;

			var order = new Order
			{
				UserId = dto.UserId,
				OrderDate = DateTime.UtcNow,
				OrderItems = new List<OrderItem>()
			};

			foreach (var itemDto in dto.Items)
			{
				var game = await _gameRepository.GetByIdAsync(itemDto.GameId);
				if (game == null)
					throw new Exception($"Game with ID {itemDto.GameId} not found.");

				var orderItem = new OrderItem
				{
					GameId = game.Id,
					Quantity = itemDto.Quantity,
					Price = game.Price * itemDto.Quantity
				};

				totalPrice += orderItem.Price;
				order.OrderItems.Add(orderItem);
			}

			order.TotalPrice = totalPrice;

			await _orderRepository.AddAsync(order);
			await _orderRepository.SaveChangesAsync();

			return new OrderDto
			{
				Id = order.Id,
				OrderDate = order.OrderDate,
				TotalPrice = order.TotalPrice,
				UserId = order.UserId,
				Items = order.OrderItems.Select(oi => new OrderItemDto
				{
					GameId = oi.GameId,
					GameTitle = oi.Game.Title,
					Quantity = oi.Quantity,
					Price = oi.Price
				}).ToList()
			};
		}

		public async Task<IEnumerable<OrderDto>> GetAllAsync()
		{
			var orders= await _orderRepository.GetAllAsync();
			return orders.Select(o => new OrderDto
			{
				Id = o.Id,
				OrderDate = o.OrderDate,
				TotalPrice = o.TotalPrice,
				UserId = o.UserId,
				Username = o.User.Username,
				Items = o.OrderItems.Select(oi => new OrderItemDto
				{
					GameId = oi.GameId,
					GameTitle = oi.Game.Title,
					Quantity = oi.Quantity,
					Price = oi.Price
				}).ToList()
			});
		}

		public async Task<OrderDto?> GetByIdAsync(long id)
		{
			var order = await _orderRepository.GetByIdAsync(id);
			if (order == null)
				return null;
			return new OrderDto
			{
				Id = order.Id,
				OrderDate = order.OrderDate,
				TotalPrice = order.TotalPrice,
				UserId = order.UserId,
				Username = order.User.Username,
				Items = order.OrderItems.Select(oi => new OrderItemDto
				{
					GameId = oi.GameId,
					GameTitle = oi.Game.Title,
					Quantity = oi.Quantity,
					Price = oi.Price
				}).ToList()
			};
		}

		public async Task<IEnumerable<OrderDto>> GetByUserIdAsync(long userId)
		{
			var orders = await _orderRepository.GetByUserIdAsync(userId);
			return orders.Select(o => new OrderDto
			{
				Id = o.Id,
				OrderDate = o.OrderDate,
				TotalPrice = o.TotalPrice,
				UserId = o.UserId,
				Username = o.User.Username,
				Items = o.OrderItems.Select(oi => new OrderItemDto
				{
					GameId = oi.GameId,
					GameTitle = oi.Game.Title,
					Quantity = oi.Quantity,
					Price = oi.Price
				}).ToList()
			});
		}
	}
}
