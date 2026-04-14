using LifeOps.Application.DailyLogs.Queries;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace LifeOps.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LifeOpsController : ControllerBase
{
    private readonly IMediator _mediator;

    public LifeOpsController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet("daily-logs")]
    public async Task<IActionResult> GetDailyLogs()
    {
        var result = await _mediator.Send(new GetDailyLogsQuery());
        return Ok(result);
    }
}
