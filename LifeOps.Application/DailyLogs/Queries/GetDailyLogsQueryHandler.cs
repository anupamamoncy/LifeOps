using LifeOps.Application.DailyLogs.DTOs;
using LifeOps.Domain.Entities;
using MediatR;

namespace LifeOps.Application.DailyLogs.Queries;

public class GetDailyLogsQueryHandler : IRequestHandler<GetDailyLogsQuery, List<DailyLogDto>>
{
    public Task<List<DailyLogDto>> Handle(GetDailyLogsQuery request, CancellationToken cancellationToken)
    {
        // Mock data to showcase the application during interview
        var mockLogs = new List<DailyLogDto>
        {
            new DailyLogDto 
            { 
                Id = Guid.NewGuid(), 
                Title = "Morning Reflection", 
                Content = "Feeling energized and ready to tackle the coding challenges of the day.", 
                CreatedDate = DateTime.UtcNow.AddHours(-5),
                Mood = Mood.Productive.ToString(),
                Tags = new List<string> { "Career", "Mindset" }
            },
            new DailyLogDto 
            { 
                Id = Guid.NewGuid(), 
                Title = "Work Sessions", 
                Content = "Finished the architecture overview and started implementing the MediatR patterns.", 
                CreatedDate = DateTime.UtcNow.AddHours(-2),
                Mood = Mood.Inspired.ToString(),
                Tags = new List<string> { "Code", "Architecture" }
            }
        };

        return Task.FromResult(mockLogs);
    }
}
