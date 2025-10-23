using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GameStore.Models
{
	public class OrderItem
	{
		public long OrderId { get; set; }
		public long GameId { get; set; }
		[Required]
		[Range(1, int.MaxValue)]
		public int Quantity { get; set; }
		[Column(TypeName = "decimal(18,2)")]
		[Required]
		public decimal Price { get; set; }

		public virtual Order Order { get; set; } = null!;
		public virtual Game Game { get; set; } = null!;

	}
}
