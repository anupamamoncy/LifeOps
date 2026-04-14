# Build Stage
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

# Copy all projects
COPY ["LifeOps.API/LifeOps.API.csproj", "LifeOps.API/"]
COPY ["LifeOps.Application/LifeOps.Application.csproj", "LifeOps.Application/"]
COPY ["LifeOps.Domain/LifeOps.Domain.csproj", "LifeOps.Domain/"]
COPY ["LifeOps.Infrastructure/LifeOps.Infrastructure.csproj", "LifeOps.Infrastructure/"]

# Restore
RUN dotnet restore "LifeOps.API/LifeOps.API.csproj"

# Copy everything else
COPY . .
WORKDIR "/src/LifeOps.API"

# Build and Publish
RUN dotnet build "LifeOps.API.csproj" -c Release -o /app/build
RUN dotnet publish "LifeOps.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime Stage
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "LifeOps.API.dll"]
