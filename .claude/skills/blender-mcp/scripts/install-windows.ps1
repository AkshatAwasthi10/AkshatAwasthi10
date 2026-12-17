# Installs MCP for Blender: source clone on E:\Software, then the official setup.
# Run in PowerShell on the Windows PC:
#   powershell -ExecutionPolicy ByPass -File install-windows.ps1
$ErrorActionPreference = 'Stop'
$Root = if ($env:BLENDER_MCP_ROOT) { $env:BLENDER_MCP_ROOT } else { 'E:\Software' }
$Dest = Join-Path $Root 'mcp-for-blender'

if (-not (Test-Path $Root)) { New-Item -ItemType Directory -Path $Root | Out-Null }

if (Test-Path (Join-Path $Dest '.git')) {
    git -C $Dest pull --ff-only
} else {
    git clone --depth 1 https://github.com/ahujasid/mcp-for-blender.git $Dest
}

# Official installer: installs uv if missing, then runs `uvx mcp-for-blender setup`
# (configures MCP clients + installs/enables the Blender addon).
& powershell -ExecutionPolicy ByPass -File (Join-Path $Dest 'install.ps1')

Write-Host "Source is in $Dest. Now fully quit and reopen Claude (tray icon -> Quit), then open Blender."
