namespace GameStoreProjekat.DTO
{
	public class OrderDto
	{
		public long Id { get; init; }
		public DateTime OrderDate { get; init; }
		public decimal TotalPrice { get; init; }
		public long UserId { get; init; }
		public string Username { get; init; } = null!;
		public List<OrderItemDto> Items { get; init; } = new();
	}
}
