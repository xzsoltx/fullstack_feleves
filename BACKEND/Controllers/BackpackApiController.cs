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
            var resultBackpack = SolveKnapsackProblem(items, inputData.BackpackCapacity);
            return Ok(resultBackpack);
        }

        private List<Item> ParseItems(string itemsRaw)
        {
            var items = new List<Item>();
            var itemStrings = itemsRaw.Split(new[] { '\n' }, StringSplitOptions.RemoveEmptyEntries);
            int idCounter = 1;

            foreach (var itemString in itemStrings)
            {
                var parts = itemString.Split(',');
                if (parts.Length == 3 && int.TryParse(parts[1], out int size) && int.TryParse(parts[2], out int value))
                {
                    items.Add(new Item
                    {
                        Id = idCounter++,
                        Name = parts[0].Trim(),
                        Size = size,
                        Value = value,
                        IsIn = false
                    });
                }
            }
            return items;
        }

        
    }
}
