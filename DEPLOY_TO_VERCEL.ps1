# One-click Vercel deploy helper for ClarixForge Technologies Website
# Requires your explicit Vercel login (npx vercel login) on first run.
$ErrorActionPreference = "Stop"
$env:Path = "C:\Program Files\nodejs;" + $env:Path
Set-Location $PSScriptRoot

Write-Host "1. Verifying TypeScript, ESLint & Production Build..." -ForegroundColor Cyan
npm.cmd run typecheck
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm.cmd run lint
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm.cmd run build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "2. Launching Vercel CLI deployment (follow browser login prompt if asked)..." -ForegroundColor Yellow
npx.cmd vercel --prod
