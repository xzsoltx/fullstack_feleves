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
            var itemStrings = itemsRaw.Split(new[] { '\n', '\r' }, StringSplitOptions.RemoveEmptyEntries)
                .Select( s => s.Trim()).Where(s => !string.IsNullOrWhiteSpace(s));

            foreach (var itemString in itemStrings)
            {
                var parts = itemString.Split(',');
                if (parts.Length == 3 && int.TryParse(parts[1], out int size) && int.TryParse(parts[2], out int value))
                {
                    items.Add(new Item
                    {
                        Name = parts[0].Trim(),
                        Size = size,
                        Value = value,
                        IsIn = false
                    });
                }
            }
            return items;
        }

        private Backpack SolveKnapsackProblem(List<Item> items, int capacity)
        {
            int n = items.Count;
            var dp = new int[n + 1, capacity + 1];
            for (int i = 1; i <= n; i++)
            {
                for (int w = 0; w <= capacity; w++)
                {
                    if (items[i - 1].Size <= w)
                    {
                        dp[i, w] = Math.Max(dp[i - 1, w], dp[i - 1, w - items[i - 1].Size] + items[i - 1].Value);
                    }
                    else
                    {
                        dp[i, w] = dp[i - 1, w];
                    }
                }
            }
            var resultBackpack = new Backpack 
            {
                SelectedItems = new List<Item>(), 
                TotalValue = dp[n, capacity],
                Capacity = capacity
            };
            int remainingCapacity = capacity;
            for (int i = n; i > 0 && remainingCapacity > 0; i--)
            {
                if (dp[i, remainingCapacity] != dp[i - 1, remainingCapacity])
                {
                    resultBackpack.SelectedItems.Add(items[i - 1]);
                    items[i - 1].IsIn = true;
                    remainingCapacity -= items[i - 1].Size;
                }
            }
            resultBackpack.IsFull = remainingCapacity == 0;
            return resultBackpack;
        }
    }
}
