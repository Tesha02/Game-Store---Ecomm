namespace GameStoreProjekat.DTO
{
	public class GameCreateDto
	{
		public string Title { get; set; } = null!;
		public string Description { get; set; } = null!;
		public decimal Price { get; set; }
		public DateTime ReleaseDate { get; set; }
		public long GenreId { get; set; }
		public long PublisherId { get; set; }
	}
}
