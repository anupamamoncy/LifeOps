using LifeOps.Application.Analysis.Services;
using Microsoft.Extensions.DependencyInjection;
using System.Reflection;

namespace LifeOps.Application;

public static class DependencyInjection
{
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(Assembly.GetExecutingAssembly()));
        services.AddScoped<ISentimentService, LocalSentimentService>();
        return services;
    }
}
