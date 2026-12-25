FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["sync.csproj", "."]
RUN dotnet restore "./sync.csproj"
COPY . .
WORKDIR "/src/."
RUN dotnet build "sync.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "sync.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
RUN mkdir -p config && chown -R app:app config
USER app
ENTRYPOINT ["dotnet", "sync.dll"]
