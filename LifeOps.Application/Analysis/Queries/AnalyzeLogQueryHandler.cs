using LifeOps.Application.Analysis.Services;
using MediatR;

namespace LifeOps.Application.Analysis.Queries;

public class AnalyzeLogQueryHandler : IRequestHandler<AnalyzeLogQuery, string>
{
    private readonly ISentimentService _sentimentService;

    public AnalyzeLogQueryHandler(ISentimentService sentimentService)
    {
        _sentimentService = sentimentService;
    }

    public Task<string> Handle(AnalyzeLogQuery request, CancellationToken cancellationToken)
    {
        var sentiment = _sentimentService.AnalyzeSentiment(request.Content);
        return Task.FromResult(sentiment);
    }
}
