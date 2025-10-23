namespace GameStoreProjekat.DTO
{
	public class GameDto
	{
		public long Id { get; set; }
		public string Title { get; set; } = null!;
		public string Description { get; set; } = null!;
		public decimal Price { get; set; }
		public string GenreName { get; set; } = null!;
		public string PublisherName { get; set; } = null!;
	}
}
