namespace GameStoreProjekat.DTO
{
	public class OrderItemDto
	{
		public long GameId { get; init; }
		public string GameTitle { get; init; } = null!;
		public int Quantity { get; init; }
		public decimal Price { get; init; }
	}
}
