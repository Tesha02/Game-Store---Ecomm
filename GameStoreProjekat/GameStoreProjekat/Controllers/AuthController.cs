using GameStore.Data;
using GameStore.Models;
using GameStoreProjekat.DTO.Auth;
using GameStoreProjekat.Services;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
using System.Text;

namespace GameStoreProjekat.Controllers
{
	[ApiController]
	[Route("[controller]")]
	public class AuthController : ControllerBase
	{
		private readonly AuthService _authService;
		private readonly GameStoreContext _context;

		public AuthController(AuthService authService, GameStoreContext context)
		{
			_authService = authService;
			_context = context;
		}

		[HttpPost("register")]
		public async Task<IActionResult> Register([FromBody] RegisterDto dto)
		{
			if (_context.Users.Any(u => u.Username == dto.Username))
				return BadRequest("Username already exists");

			var user = new User
			{
				Username = dto.Username,
				Email = dto.Email,
				PasswordHash = HashPassword(dto.Password),
				Role = "Customer"
			};

			_context.Users.Add(user);
			await _context.SaveChangesAsync();

			return Ok("User registered successfully");
		}

		[HttpPost("login")]
		public IActionResult Login([FromBody] LoginDto dto)
		{
			var user = _context.Users.FirstOrDefault(u => u.Username == dto.Username);
			if (user == null || !VerifyPassword(dto.Password, user.PasswordHash))
				return Unauthorized("Invalid username or password");

			var token = _authService.GenerateJwtToken(user);
			return Ok(new { token, role = user.Role, username = user.Username });
		}

		private static string HashPassword(string password)
		{
			using var sha256 = SHA256.Create();
			var bytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
			return Convert.ToBase64String(bytes);
		}

		private static bool VerifyPassword(string password, string hashed)
		{
			return HashPassword(password) == hashed;
		}
	}

	public class LoginDto
	{
		public string Username { get; set; } = null!;
		public string Password { get; set; } = null!;
	}
}
