using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Repositories.Interfaces;
using GameStoreProjekat.Services.Interfaces;

namespace GameStoreProjekat.Services
{
	public class GameService : IGameService
	{
		private readonly IGameRepository _repository;

		public GameService(IGameRepository repository)
		{
			_repository = repository;
		}

		public async Task<IEnumerable<GameDto>> GetAllAsync()
		{
			var games = await _repository.GetAllAsync();
			return games.Select(g => new GameDto
			{
				Id = g.Id,
				Title = g.Title,
				Description = g.Description,
				Price = g.Price,
				GenreName = g.Genre.Name,
				PublisherName = g.Publisher.Name
			});
		}

		public async Task<GameDto?> GetByIdAsync(long id)
		{
			var game = await _repository.GetByIdAsync(id);
			return game == null ? null : new GameDto
			{
				Id = game.Id,
				Title = game.Title,
				Description = game.Description,
				Price = game.Price,
				GenreName = game.Genre.Name,
				PublisherName = game.Publisher.Name
			};
		}

		public async Task<GameDto> CreateAsync(GameCreateDto dto)
		{
			var game = new Game
			{
				Title = dto.Title,
				Description = dto.Description,
				Price = dto.Price,
				ReleaseDate = dto.ReleaseDate,
				GenreId = dto.GenreId,
				PublisherId = dto.PublisherId
			};

			await _repository.AddAsync(game);
			await _repository.SaveChangesAsync();

			return new GameDto
			{
				Id = game.Id,
				Title = game.Title,
				Description = game.Description,
				Price = game.Price,
				GenreName = game.Genre?.Name ?? "",
				PublisherName = game.Publisher?.Name ?? ""
			};
		}

		public async Task<GameDto?> UpdateAsync(long id, GameCreateDto dto)
		{
			var game = await _repository.GetByIdAsync(id);
			if (game == null) return null;

			game.Title = dto.Title;
			game.Description = dto.Description;
			game.Price = dto.Price;
			game.ReleaseDate = dto.ReleaseDate;
			game.GenreId = dto.GenreId;
			game.PublisherId = dto.PublisherId;

			_repository.Update(game);
			await _repository.SaveChangesAsync();

			return new GameDto
			{
				Id = game.Id,
				Title = game.Title,
				Description = game.Description,
				Price = game.Price,
				GenreName = game.Genre?.Name ?? "",
				PublisherName = game.Publisher?.Name ?? ""
			};
		}

		public async Task<bool> DeleteAsync(long id)
		{
			var game = await _repository.GetByIdAsync(id);
			if (game == null) return false;

			_repository.Delete(game);
			await _repository.SaveChangesAsync();
			return true;
		}
	}

}
