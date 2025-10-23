using GameStore.Data;
using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GameStore.Controllers
{
	[ApiController]
	[Route("[controller]")]
	public class GameController : ControllerBase
	{
		private readonly IGameService _service;
		public GameController(IGameService service)
		{
			_service = service;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<Game>>> GetGames()
		{
			var games = await _service.GetAllAsync();
			return Ok(games);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<Game>> GetGameById(long id)
		{
			var game = await _service.GetByIdAsync(id);
			return Ok(game);
		}

		[HttpPost]
		public async Task<ActionResult<Game>> CreateGame(GameCreateDto game)
		{
			if (game == null)
				return BadRequest();
			var createdGame = await _service.CreateAsync(game);
			return Ok();

		}
		[HttpPut("{id}")]
		public async Task<ActionResult<Game>> UpdateGame(long id, GameCreateDto game)
		{
			if (game == null)
				return BadRequest();
			var updatedGame = await _service.UpdateAsync(id, game);
			if (updatedGame == null)
				return NotFound();
			return Ok(updatedGame);
		}

		[HttpDelete("{id}")]
		public async Task<ActionResult> DeleteGame(long id)
		{
			var deleted = await _service.DeleteAsync(id);
			if (!deleted)
				return NotFound();
			return NoContent();
		}
	}
}
