using LifeOps.Application.DailyLogs.DTOs;
using MediatR;

namespace LifeOps.Application.DailyLogs.Queries;

public record GetDailyLogsQuery : IRequest<List<DailyLogDto>>;
