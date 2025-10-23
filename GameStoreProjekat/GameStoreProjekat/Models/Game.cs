using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GameStore.Models
{
	public class Game
	{
		public long Id { get; set; }
		[Required]
		public string Title { get; set; } = null!;
		public string? Description { get; set; }
		[Column(TypeName = "decimal(18,2)")]
		public decimal Price { get; set; }
		public DateTime ReleaseDate { get; set; }
		public long GenreId { get; set; }
		[ForeignKey("GenreId")]
		public virtual Genre Genre { get; set; }
		public long PublisherId { get; set; }
		[ForeignKey("PublisherId")]
		public virtual Publisher Publisher { get; set; }
		public virtual List<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
		[MaxLength(200)]
		public string? ImageUrl { get; set; }
	}
}
