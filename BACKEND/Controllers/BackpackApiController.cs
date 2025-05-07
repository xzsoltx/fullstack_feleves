using Microsoft.AspNetCore.Mvc;
using BACKEND.Models;

namespace BACKEND.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class BackpackApiController : ControllerBase
    {
        [HttpPost]
        public IActionResult CalculateBackpack([FromBody] InputData inputData)
        {
            if (inputData == null || string.IsNullOrEmpty(inputData.ItemsRaw) || inputData.BackpackCapacity <= 0)
            {
                return BadRequest("Invalid input data.");
            }
            var items = ParseItems(inputData.ItemsRaw);
            var backpack = new Backpack
            {
                Capacity = inputData.BackpackCapacity,
                Item = items
            };
            backpack.TotalValue = CalculateTotalValue(backpack.Item);
            backpack.IsFull = CheckIfBackpackIsFull(backpack.Item, backpack.Capacity);
            return Ok(backpack);
        }

    }
}
