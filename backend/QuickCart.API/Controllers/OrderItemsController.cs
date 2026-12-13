using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuickCart.API.Data;
using QuickCart.API.Models;

namespace QuickCart.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrderItemsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public OrderItemsController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetOrderItems()
        {
            var items = await _context.OrderItems
                .Include(x => x.Product)
                    .ThenInclude(p => p!.Category)
                .Include(x => x.Order)
                .ToListAsync();

            return Ok(items);
        }
        [HttpPost]
        public async Task<IActionResult> AddOrderItem(OrderItem item)
        {
            _context.OrderItems.Add(item);
            await _context.SaveChangesAsync();

            return Ok(item);
        }
    }
}