using GameStoreProjekat.DTO;
using GameStoreProjekat.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GameStoreProjekat.Controllers
{
	[ApiController]
	[Route("[controller]")]
	public class OrderController : ControllerBase
	{
		private readonly IOrderService _service;

		public OrderController(IOrderService service)
		{
			_service = service;
		}

		[HttpPost]
		public async Task<IActionResult> CreateOrder(OrderCreateDto dto)
		{
			var order = await _service.CreateAsync(dto);
			return Ok(order);
		}

		[HttpGet("{id}")]
		public async Task<IActionResult> GetOrderById(long id)
		{
			var order = await _service.GetByIdAsync(id);
			if (order == null)
				return NotFound();
			return Ok(order);
		}

		[HttpGet]
		public async Task<IActionResult> GetAllOrders()
		{
			var orders = await _service.GetAllAsync();
			return Ok(orders);
		}

		[HttpGet("user/{userId}")]
		public async Task<IActionResult> GetOrdersByUserId(long userId)
		{
			var orders = await _service.GetByUserIdAsync(userId);
			return Ok(orders);
		}


	}
}
