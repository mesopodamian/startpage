# Startpage

A minimal, self-hosted start page with a customizable clock and artwork display.

## Features

- **Customizable Clock** - Choose from 16 digital/cyberpunk-style fonts
- **Dynamic Artwork** - Display curated wallpapers with optional accent color matching
- **Remote Sync** - Optional sync server for multi-device access

## Quick Start

### Frontend Only

Simply open `index.html` in your browser, or serve it locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`

### With Sync Server

1. Start the sync server:

```bash
cd server/sync
dotnet run
```

2. Serve the frontend as above, open `http://localhost:8000` and set the sync server address to `http://localhost:5219` in the settings menu.

The server only accepts browser requests from the origins in `AllowedOrigins` (`server/sync/appsettings.json`), plus `http://localhost:8000` when started with `dotnet run`. A page opened directly from disk can't sync.

## Docker

### Frontend

```bash
docker build -t startpage .
docker run -p 8080:80 startpage
```

### Sync Server

```bash
cd server/sync
docker build -t startpage-sync .
docker run -p 5000:8080 -v startpage-config:/app/config \
  -e AllowedOrigins__0=http://localhost:8080 startpage-sync
```

Set `AllowedOrigins__0` to the address you open the frontend at. The volume keeps the saved settings when the container is replaced.

## Tech Stack

- **Frontend**: Vanilla JavaScript, HTML, CSS (no build step, no framework)
- **Backend**: .NET 10 Minimal API
- **Fonts**: Google Fonts + DSEG7 for clock display

## License

MIT
