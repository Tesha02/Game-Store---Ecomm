using System.ComponentModel.DataAnnotations;

namespace GameStore.Models
{
	public class Publisher
	{
		public long Id { get; set; }
		[Required]
		[MaxLength(100)]
		public string Name { get; set; }= null!;
		[Required]
		public string Country { get; set; } = null!;
		public virtual List<Game> Games { get; set; }=new List<Game>();
	}
}
