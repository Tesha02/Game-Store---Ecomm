
using GameStore.Data;
using GameStoreProjekat.Repositories.Interfaces;
using GameStoreProjekat.Repositories;
using GameStoreProjekat.Services.Interfaces;
using GameStoreProjekat.Services;
using Microsoft.EntityFrameworkCore;
using GameStoreProjekat.Helpers;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace GameStoreProjekat
{
	public class Program
	{
		public static void Main(string[] args)
		{
			var builder = WebApplication.CreateBuilder(args);

			// Add services to the container.

			builder.Services.AddControllers();
			builder.Services.AddDbContext<GameStoreContext>(options =>
				options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
			// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
			builder.Services.AddEndpointsApiExplorer();
			builder.Services.AddSwaggerGen();

			//dodajemo
			builder.Services.AddScoped<IGameRepository, GameRepository>();
			builder.Services.AddScoped<IGameService, GameService>();
			//servisi za genre
			builder.Services.AddScoped<IGenreRepository, GenreRepository>();
			builder.Services.AddScoped<IGenreService, GenreService>();
			//za publishera
			builder.Services.AddScoped<IPublisherRepository, PublisherRepository>();
			builder.Services.AddScoped<IPublisherService, PublisherService>();
			//za usera
			builder.Services.AddScoped<IUserRepository, UserRepository>();
			builder.Services.AddScoped<IUserService, UserService>();
			//za order
			builder.Services.AddScoped<IOrderRepository, OrderRepository>();
			builder.Services.AddScoped<IOrderService, OrderService>();

			//za cors
			builder.Services.AddCors(options =>
			{
				options.AddPolicy("AllowFrontend",
					policy =>
					{
						policy.WithOrigins("http://localhost:3000") // React port
							  .AllowAnyHeader()
							  .AllowAnyMethod();
					});
			});

			//autorizacija
			var jwtSettings = builder.Configuration.GetSection("Jwt").Get<JwtSettings>();
			builder.Services.AddSingleton(jwtSettings);

			builder.Services.AddAuthentication(options =>
			{
				options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
				options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
			})
			.AddJwtBearer(options =>
			{
				options.TokenValidationParameters = new TokenValidationParameters
				{
					ValidateIssuer = true,
					ValidateAudience = true,
					ValidateLifetime = true,
					ValidateIssuerSigningKey = true,
					ValidIssuer = jwtSettings.Issuer,
					ValidAudience = jwtSettings.Audience,
					IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.Key))
				};
			});

			builder.Services.AddScoped<AuthService>();


			var app = builder.Build();

			app.UseCors("AllowFrontend");
			app.UseAuthentication();
			app.UseAuthorization();

			// Configure the HTTP request pipeline.
			if (app.Environment.IsDevelopment())
			{
				app.UseSwagger();
				app.UseSwaggerUI();
			}

			app.UseHttpsRedirection();

			app.UseAuthorization();


			app.MapControllers();

			app.Run();
		}
	}
}
