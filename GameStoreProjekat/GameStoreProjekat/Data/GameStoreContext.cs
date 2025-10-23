using GameStore.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStore.Data
{
	public class GameStoreContext : DbContext
	{
		public GameStoreContext(DbContextOptions<GameStoreContext> options)
		: base(options)
		{
		}

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			base.OnModelCreating(modelBuilder);

			modelBuilder.Entity<OrderItem>()
				.HasKey(oi => new { oi.OrderId, oi.GameId });

			modelBuilder.Entity<OrderItem>()
				.HasOne(oi=>oi.Game)
				.WithMany(g=>g.OrderItems)
				.HasForeignKey(oi => oi.GameId);

			modelBuilder.Entity<OrderItem>()
				.HasOne(oi => oi.Order)
				.WithMany(o => o.OrderItems)
				.HasForeignKey(oi => oi.OrderId);

			modelBuilder.Entity<User>()
				.HasIndex(u => u.Username)
				.IsUnique();
			modelBuilder.Entity<User>()
				.HasIndex(u => u.Email)
				.IsUnique();
		}

		public DbSet<User> Users { get; set; }
		public DbSet<Game> Games { get; set; }
		public DbSet<Publisher> Publishers { get; set; }
		public DbSet<Genre> Genres { get; set; }
		public DbSet<Order> Orders { get; set; }
		public DbSet<OrderItem> OrderItems { get; set; }


	}
}
