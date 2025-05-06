namespace BACKEND.Models
{
    public class Thing
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int Size { get; set; }
        public int Value { get; set; }
        public bool FitsInBackpack { get; set; }
    }
}
