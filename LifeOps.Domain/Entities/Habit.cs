namespace LifeOps.Domain.Entities;

public class Habit
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public int TargetFrequency { get; set; } // Times per week
    public List<DateTime> CompletionHistory { get; set; } = new();
    public string EmojiIcon { get; set; } = "🔥";
}
