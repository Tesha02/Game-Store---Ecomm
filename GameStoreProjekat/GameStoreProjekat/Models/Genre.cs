using System.ComponentModel.DataAnnotations;

namespace GameStore.Models
{
	public class Genre
	{
		public long Id { get; set; }
		[Required]
		[MaxLength(100)]
		public string Name { get; set; }=null!;
		public virtual List<Game> Games { get; set; }=new List<Game>();
	}
}
