namespace LifeOps.Domain.Entities;

public enum Mood
{
    Neutral,
    Productive,
    Energetic,
    Exhausted,
    Inspired
}

public class DailyLog
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
    public Mood CurrentMood { get; set; }
    public List<string> Tags { get; set; } = new();
}
