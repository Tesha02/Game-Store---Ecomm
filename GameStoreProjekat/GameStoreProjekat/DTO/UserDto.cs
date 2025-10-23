using GameStore.Models;
using System.ComponentModel.DataAnnotations;

namespace GameStoreProjekat.DTO
{
	public class UserDto
	{
		public long Id { get; set; }
		public string Username { get; set; } = null!;
		public string Email { get; set; } = null!;
		public string Role { get; set; } = null!; 
	}
}
