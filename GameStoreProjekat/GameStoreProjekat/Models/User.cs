using System.ComponentModel.DataAnnotations;

namespace GameStore.Models
{
	public class User
	{
		public long Id { get; set; }
		[Required]
		[MaxLength(50)]
		public string Username { get; set; } = null!;
		[Required]
		[EmailAddress]
		[MaxLength(50)]
		public string Email { get; set; } = null!;
		[Required]
		[MaxLength(200)]
		public string PasswordHash { get; set; } = null!;
		public string Role { get; set; } = "Customer"; // ili "Admin"
		public virtual List<Order> Orders { get; set; } = new();

	}
}
