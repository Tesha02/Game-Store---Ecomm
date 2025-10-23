using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GameStore.Models
{
	public class Order
	{
		public long Id { get; set; }
		[Required]
		public DateTime OrderDate { get; set; }
		[Column(TypeName = "decimal(18,2)")]
		[Required]
		public decimal TotalPrice { get; set; }
		public long UserId { get; set; }
		[ForeignKey("UserId")]
		public virtual User User { get; set; } = null!;
		public virtual List<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
	}
}