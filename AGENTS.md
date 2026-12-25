# Agent Guidelines

## Git Workflow
- **NEVER commit or push without explicit user instruction**
- Wait for clear commands like "commit", "push", or "commit and push"
- If user says "commit" only, do not push
- If user says "push" only, push existing commits
- Always confirm what action was taken

## Project Structure
- Frontend: Vanilla JS/HTML/CSS (no build step, no framework)
- Backend: .NET 10 minimal API in `server/sync/`
- Deployment: GitHub Pages (frontend, on every push to `main`), Docker via `server/sync/deploy.sh` (sync server)

## Commands
- **Run frontend**: Open `index.html` in browser or `python3 -m http.server 8000`
- **Run sync server**: `cd server/sync && dotnet run`
- **Build Docker (frontend)**: `docker build -t startpage .`
- **Build Docker (server)**: `cd server/sync && docker build -t startpage-sync .`

## Code Style - JavaScript
- Use `const`/`let`, never `var`
- Functions: camelCase (`applySettings`, `setClockFont`)
- Constants: UPPER_SNAKE_CASE (`THEME_SETTINGS_KEY`, `REMOTE_SERVER_ADDRESS_SETTING_KEY`)
- DOM elements: camelCase matching element ID (`menuToggle`, `sideMenu`)
- Use template literals for string interpolation
- Prefer arrow functions for callbacks; regular functions for hoisted declarations
- Error handling: `try/catch` with `console.error()`, user-facing errors via `showToast()`

## Code Style - C# (server/sync)
- .NET 10 minimal API pattern (no controllers)
- PascalCase for classes, methods, properties
- Nullable reference types enabled
- Models defined at bottom of Program.cs
