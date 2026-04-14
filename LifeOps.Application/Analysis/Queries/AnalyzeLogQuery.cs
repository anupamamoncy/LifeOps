using MediatR;

namespace LifeOps.Application.Analysis.Queries;

public record AnalyzeLogQuery(string Content) : IRequest<string>;
