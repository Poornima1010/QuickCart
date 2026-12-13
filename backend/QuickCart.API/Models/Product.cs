using Microsoft.EntityFrameworkCore;

namespace QuickCart.API.Models
{
    public class Product
    {
        public int Id { get; set; }

        public string Name { get; set; } = "";

        public string Description { get; set; } = "";

        [Precision(18, 2)]
        public decimal Price { get; set; }

        public int Stock { get; set; }

        // Foreign Key
        public int? CategoryId { get; set; }

        // Navigation Property
        public Category? Category { get; set; }
        public string ImageUrl { get; set; } = "";
    }
}
