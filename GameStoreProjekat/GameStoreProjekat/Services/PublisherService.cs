using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Repositories.Interfaces;
using GameStoreProjekat.Services.Interfaces;

namespace GameStoreProjekat.Services
{
	public class PublisherService : IPublisherService
	{
		private readonly IPublisherRepository _repository;
		public PublisherService(IPublisherRepository publisherRepository)
		{
			_repository = publisherRepository;
		}
		public async Task<PublisherDto> CreateAsync(PublisherCreateDto dto)
		{
			var publisher = new Publisher
			{
				Name = dto.Name,
				Country = dto.Country
			};
			await _repository.AddAsync(publisher);
			await _repository.SaveChangesAsync();
			return new PublisherDto
			{
				Id = publisher.Id,
				Name = publisher.Name,
				Country=publisher.Country
			};
		}

		public async Task<bool> DeleteAsync(long id)
		{
			var publisher = await _repository.GetByIdAsync(id);
			if (publisher == null)
				return false;
			_repository.Delete(publisher);
			await _repository.SaveChangesAsync();
			return true;
		}

		public async Task<IEnumerable<PublisherDto>> GetAllAsync()
		{
			var publishers = await _repository.GetAllAsync();
			return publishers.Select(p => new PublisherDto
			{
				Id = p.Id,
				Name = p.Name,
				Country = p.Country
			});
		}

		public async Task<PublisherDto?> GetByIdAsync(long id)
		{
			var publisher = await _repository.GetByIdAsync(id);
			return publisher == null ? null : new PublisherDto
			{
				Id = publisher.Id,
				Name = publisher.Name,
				Country = publisher.Country
			};
		}

		public async Task<PublisherDto?> UpdateAsync(long id, PublisherCreateDto dto)
		{
			var publisher = await _repository.GetByIdAsync(id);
			if (publisher == null)
				return null;
			publisher.Name = dto.Name;
			publisher.Country = dto.Country;
			_repository.Update(publisher);
			await _repository.SaveChangesAsync();
			return new PublisherDto
			{
				Id = publisher.Id,
				Name = publisher.Name,
				Country = publisher.Country
			};

		}
	}
}
