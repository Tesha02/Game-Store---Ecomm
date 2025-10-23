using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Repositories;
using GameStoreProjekat.Repositories.Interfaces;
using GameStoreProjekat.Services.Interfaces;

namespace GameStoreProjekat.Services
{
	public class GenreService : IGenreService
	{
		private readonly IGenreRepository _repository;
		public GenreService(IGenreRepository genreRepository)
		{
			_repository = genreRepository;
		}
		public async Task<GenreDto> CreateAsync(GenreCreateDto dto)
		{
			var genre= new Genre
			{
				Name = dto.Name
			};
			await _repository.AddAsync(genre);
			await _repository.SaveChangesAsync();
			return new GenreDto
			{
				Id = genre.Id,
				Name = genre.Name
			};
		}

		public async Task<bool> DeleteAsync(long id)
		{
			var genre = await _repository.GetByIdAsync(id);
			if (genre == null)
				return false;
			_repository.Delete(genre);
			await _repository.SaveChangesAsync();
			return true;
		}

		public async Task<IEnumerable<GenreDto>> GetAllAsync()
		{
			var genres = await _repository.GetAllAsync();
			return genres.Select(g => new GenreDto
			{
				Id = g.Id,
				Name = g.Name
			});
		}

		public async Task<GenreDto?> GetByIdAsync(long id)
		{
			var genre = await _repository.GetByIdAsync(id);
			return genre == null ? null : new GenreDto
			{
				Id = genre.Id,
				Name = genre.Name
			};
		}

		public async Task<GenreDto?> UpdateAsync(long id, GenreCreateDto dto)
		{
			var genre = await _repository.GetByIdAsync(id);
			if (genre == null)
				return null;
			genre.Name = dto.Name;
			_repository.Update(genre);
			await _repository.SaveChangesAsync();
			return new GenreDto
			{
				Id = genre.Id,
				Name = genre.Name
			};

		}
	}
}
