using LifeOps.Domain.Entities;

namespace LifeOps.Application.DailyLogs.DTOs;

public class DailyLogDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedDate { get; set; }
    public string Mood { get; set; } = string.Empty;
    public List<string> Tags { get; set; } = new();
}
