public class Bill
{
    public string Id { get; set; } = string.Empty;

    public string SocietyId { get; set; } = string.Empty;

    public string UserId { get; set; } = string.Empty;

    public string BillType { get; set; } = string.Empty;

    public decimal TotalAmount { get; set; }

    public decimal PaidAmount { get; set; }

    public decimal DueAmount { get; set; }

    public DateTime DueDate { get; set; }

    public bool IsPaid => DueAmount <= 0;
}