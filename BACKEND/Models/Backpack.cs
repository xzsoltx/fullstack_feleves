using Microsoft.AspNetCore.Components.Web;

namespace BACKEND.Models
{
    public class Backpack
    {
        public int Height { get; set; }
        public int Width { get; set; }
        public List<Item> Things { get; set; } = new List<Item>();
        public int TotalValue { get; set; }
        public int TotalSize { get; set; }
        public bool IsFull { get; set; }
    }
}
