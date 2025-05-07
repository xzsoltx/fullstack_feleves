using Microsoft.AspNetCore.Components.Web;

namespace BACKEND.Models
{
    public class Backpack
    {
        public List<Item> Items { get; set; } = new List<Item>();
        public int TotalValue { get; set; }
        public int Capacity { get; set; }
        public bool IsFull { get; set; }
    }
}
