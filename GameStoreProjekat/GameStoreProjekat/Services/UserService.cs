using GameStore.Models;
using GameStoreProjekat.DTO;
using GameStoreProjekat.Helpers;
using GameStoreProjekat.Repositories.Interfaces;
using GameStoreProjekat.Services.Interfaces;
using Microsoft.AspNetCore.Identity;

namespace GameStoreProjekat.Services
{
	public class UserService : IUserService
	{
		private readonly IUserRepository _repository;
		public UserService(IUserRepository userRepository)
		{
			_repository = userRepository;
		}
		public async Task<UserDto> CreateAsync(UserCreateDto dto)
		{
			var passHash = PasswordHasher.HashPassword(dto.Password);
			var user = new User
			{
				Username = dto.Username,
				Email = dto.Email,
				PasswordHash =passHash,
				Role = dto.Role
			};

			await _repository.AddAsync(user);
			await _repository.SaveChangesAsync();
			return new UserDto
			{
				Id = user.Id,
				Username = user.Username,
				Email = user.Email,
				Role = user.Role
			};
		}

		public async Task<bool> DeleteAsync(long id)
		{
			var user = await _repository.GetByIdAsync(id);
			if (user == null)
				return false;
			_repository.Delete(user);
			await _repository.SaveChangesAsync();
			return true;
		}

		public async Task<IEnumerable<UserDto>> GetAllAsync()
		{
			var users = await _repository.GetAllAsync();
			return users.Select(p => new UserDto
			{
				Id = p.Id,
				Username = p.Username,
				Email = p.Email,
				Role = p.Role
			});
		}

		public async Task<UserDto?> GetByIdAsync(long id)
		{
			var user = await _repository.GetByIdAsync(id);
			return user == null ? null : new UserDto
			{
				Id = user.Id,
				Username = user.Username,
				Email = user.Email,
				Role = user.Role
			};
		}

		public async Task<UserDto?> UpdateAsync(long id, UserCreateDto dto)
		{
			var user = await _repository.GetByIdAsync(id);
			if (user == null)
				return null;
			user.Username = dto.Username;
			user.Email = dto.Email;
			user.Role = dto.Role;
			_repository.Update(user);
			await _repository.SaveChangesAsync();
			return new UserDto
			{
				Id = user.Id,
				Username = user.Username,
				Email = user.Email,
				Role = user.Role
			};

		}
	}
}
