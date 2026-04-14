using LifeOps.Application.Analysis.Queries;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace LifeOps.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnalysisController : ControllerBase
{
    private readonly IMediator _mediator;

    public AnalysisController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpPost("analyze-sentiment")]
    public async Task<IActionResult> AnalyzeSentiment([FromBody] AnalysisRequest request)
    {
        if (string.IsNullOrEmpty(request.Content)) return BadRequest("Content is required");
        
        var result = await _mediator.Send(new AnalyzeLogQuery(request.Content));
        return Ok(new { Sentiment = result });
    }
}

public class AnalysisRequest
{
    public string Content { get; set; } = string.Empty;
}
