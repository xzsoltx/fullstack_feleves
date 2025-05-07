using Microsoft.AspNetCore.Components.Web;

namespace BACKEND.Models
{
    public class Backpack
    {
        public int Height { get; set; }
        public int Width { get; set; }
        public List<Item> Items { get; set; } = new List<Item>();
        public int TotalValue { get; set; }
        public int Capacity { get; set; }
        public bool IsFull { get; set; }
    }
}
