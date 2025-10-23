namespace GameStoreProjekat.DTO
{
	public class OrderCreateDto
	{
		public long UserId { get; set; }
		public List<OrderItemCreateDto> Items { get; set; } = new();
	}
}
