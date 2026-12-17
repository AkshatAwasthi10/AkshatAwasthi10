---
name: blender-mcp
description: Install, connect and use MCP for Blender (github.com/ahujasid/mcp-for-blender, formerly blender-mcp) so Claude can create and edit 3D scenes, materials, lighting and renders in Blender. Use whenever the user mentions Blender, 3D modeling, 3D scenes, .blend files, Blender addon/MCP, or wants to build, render or script something in Blender — even if they don't name the MCP.
---

# MCP for Blender

Lets Claude drive a running Blender through an MCP server (`uvx mcp-for-blender`) plus a Blender addon that opens a local socket. Both must be present; the addon only runs while Blender is open.

## Environment facts
- The user's Windows PC is "STUDIO". Cloud sessions cannot run commands there and cannot reach its E: drive, so installation happens in PowerShell / Claude Code on STUDIO. Blender is a GUI app and cannot run in the cloud container.
- The user is not a developer: give short numbered steps, one command per code block, English plus a short Hindi summary.

## Install (on STUDIO, E:\Software)
1. Copy `scripts/install-windows.ps1` from this skill to the PC, open PowerShell, and run:
   ```powershell
   powershell -ExecutionPolicy ByPass -File .\install-windows.ps1
   ```
   It clones the repo to `E:\Software\mcp-for-blender` (override with `$env:BLENDER_MCP_ROOT`), installs `uv` if missing, then runs the official setup, which adds a `blender` entry to detected MCP clients (backups kept as `.bak`) and installs/enables the addon.
2. Fully quit and reopen Claude (on Windows, quit from the system tray).
3. Open Blender. Press `N` in the 3D viewport → **MCP for Blender** tab → **Start MCP Server** if not running.
- Manual alternative for Claude Code: `claude mcp add blender uvx mcp-for-blender`, then `uvx mcp-for-blender install-addon`, then enable **Interface: MCP for Blender** in Edit → Preferences → Add-ons.
- `uv` and its cache live on C: by default; only the source clone goes to E:. Run one MCP server instance only (not Cursor and Claude Desktop together).

## Using it
- Inspect the scene first (objects, materials) before modifying; build in small steps and re-check the viewport/screenshot.
- Prefer addon tools over raw Python execution; use arbitrary Python only for what tools can't do, and save the .blend before destructive operations.
- If tools are missing: confirm Blender is open, the addon is enabled, the server is started, and Claude was fully restarted.
- Check the repo README (`E:\Software\mcp-for-blender\README.md`) for current tool names; they change between versions (installed version was 2.6.7).
- Third-party asset integrations (e.g. Poly Haven, Sketchfab, Hyper3D) need the user's own keys/toggles in the addon panel; ask, never hardcode keys.
