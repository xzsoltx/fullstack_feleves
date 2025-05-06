using Microsoft.AspNetCore.Components.Web;

namespace BACKEND.Models
{
    public class Backpack
    {
        public int Height { get; set; }
        public int Width { get; set; }
        public List<Thing> Things { get; set; } = new List<Thing>();
        public int TotalValue { get; set; }
        public int TotalSize { get; set; }
        public bool IsFull { get; set; }
    }
}
