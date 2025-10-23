using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace GameStoreProjekat.Controllers
{
	[ApiController]
	[Route("[controller]")]
	public class PublisherController : ControllerBase
	{
		private readonly IPublisherService _service;
		public PublisherController(IPublisherService service)
		{
			_service = service;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<Publisher>>> GetPublishers()
		{
			var publishers = await _service.GetAllAsync();
			return Ok(publishers);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<Publisher>> GetPublisherById(long id)
		{
			var publisher = await _service.GetByIdAsync(id);
			return Ok(publisher);
		}

		[HttpPost]
		public async Task<ActionResult<PublisherDto>> Create(PublisherCreateDto dto)
		{
			if (dto == null)
				return BadRequest();
			var createdPublisher = await _service.CreateAsync(dto);
			return Ok(createdPublisher);
		}
		[HttpPut("{id}")]
		public async Task<ActionResult<Publisher>> UpdatePublisher(long id, PublisherCreateDto publisher)
		{
			if (publisher == null)
				return BadRequest();
			var updatedPublisher = await _service.UpdateAsync(id, publisher);
			if (updatedPublisher == null)
				return NotFound();
			return Ok(updatedPublisher);
		}

		[HttpDelete("{id}")]
		public async Task<ActionResult> DeletePublisher(long id)
		{
			var deleted = await _service.DeleteAsync(id);
			if (!deleted)
				return NotFound();
			return NoContent();
		}
	}
}
