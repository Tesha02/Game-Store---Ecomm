using GameStoreProjekat.DTO;
using GameStoreProjekat.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Runtime.CompilerServices;

namespace GameStoreProjekat.Controllers
{
	[ApiController]
	[Route("[controller]")]
	public class GenreController : ControllerBase
	{
		private readonly IGenreService service;
		public GenreController(IGenreService service)
		{
			this.service = service;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<GenreDto>>> GetAll()
		{
			var genres = await service.GetAllAsync();
			return Ok(genres);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<GenreDto>> GetById(long id)
		{
			var genre = await service.GetByIdAsync(id);
			if (genre == null)
				return NotFound();
			return Ok(genre);
		}
		[HttpPost]
		public async Task<ActionResult<GenreDto>> Create(GenreCreateDto dto)
		{
			if (dto == null)
				return BadRequest();
			var createdGenre = await service.CreateAsync(dto);
			return Ok(createdGenre);
		}
		[HttpPut("{id}")]
		public async Task<ActionResult<GenreDto>> Update(long id, GenreCreateDto dto)
		{
			if (dto == null)
				return BadRequest();
			var updatedGenre = await service.UpdateAsync(id, dto);
			if (updatedGenre == null)
				return NotFound();
			return Ok(updatedGenre);
		}
		[HttpDelete("{id}")]
		public async Task<ActionResult> Delete(long id)
		{
			var deleted = await service.DeleteAsync(id);
			if (!deleted)
				return NotFound();
			return NoContent();
		}

	}
}
