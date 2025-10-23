using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GameStoreProjekat.Controllers
{
	[ApiController]
	[Route("[controller]")]
	public class UserController : ControllerBase
	{
		private readonly IUserService _service;
		public UserController(IUserService service)
		{
			_service = service;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<User>>> GetUsers()
		{
			var users = await _service.GetAllAsync();
			return Ok(users);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<User>> GetUserById(long id)
		{
			var user = await _service.GetByIdAsync(id);
			return Ok(user);
		}

		[HttpPost]
		public async Task<ActionResult<UserDto>> Create(UserCreateDto dto)
		{
			if (dto == null)
				return BadRequest();
			var createdUser = await _service.CreateAsync(dto);
			return Ok(createdUser);
		}
		[HttpPut("{id}")]
		public async Task<ActionResult<User>> UpdateUser(long id, UserCreateDto user)
		{
			if (user == null)
				return BadRequest();
			var updatedUser = await _service.UpdateAsync(id, user);
			if (updatedUser == null)
				return NotFound();
			return Ok(updatedUser);
		}

		[HttpDelete("{id}")]
		public async Task<ActionResult> DeleteUser(long id)
		{
			var deleted = await _service.DeleteAsync(id);
			if (!deleted)
				return NotFound();
			return NoContent();
		}
	}
}
