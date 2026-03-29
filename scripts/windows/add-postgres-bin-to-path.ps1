# Adds PostgreSQL "bin" folder to your *user* PATH so `psql` works in PowerShell.
# Run after installing PostgreSQL:  powershell -ExecutionPolicy Bypass -File .\scripts\windows\add-postgres-bin-to-path.ps1
# Then close and reopen PowerShell (or VS Code / Cursor terminal).

$ErrorActionPreference = "Stop"

$searchRoots = @(
  "${env:ProgramFiles}\PostgreSQL",
  "${env:ProgramFiles(x86)}\PostgreSQL"
)

$psqlCandidates = @()
foreach ($root in $searchRoots) {
  if (-not (Test-Path $root)) { continue }
  $psqlCandidates += Get-ChildItem -Path $root -Recurse -Filter "psql.exe" -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -match "\\bin\\psql\.exe$" }
}

if ($psqlCandidates.Count -eq 0) {
  Write-Host ""
  Write-Host "PostgreSQL was not found under Program Files." -ForegroundColor Yellow
  Write-Host "Install PostgreSQL for Windows from: https://www.postgresql.org/download/windows/" -ForegroundColor Cyan
  Write-Host "During setup, note the password you set for the 'postgres' superuser." -ForegroundColor Cyan
  Write-Host ""
  exit 1
}

# If multiple installs exist, pick the last path when sorted (usually a newer folder name)
$chosen = $psqlCandidates | Sort-Object FullName -Descending | Select-Object -First 1

$binPath = $chosen.Directory.FullName
Write-Host "Found psql at: $($chosen.FullName)" -ForegroundColor Green

$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
if (-not $userPath) { $userPath = "" }

$parts = $userPath -split ";" | Where-Object { $_ -and $_.Trim() -ne "" }
if ($parts -contains $binPath) {
  Write-Host "PATH already contains: $binPath" -ForegroundColor Green
  exit 0
}

$newUserPath = ($parts + $binPath) -join ";"
[Environment]::SetEnvironmentVariable("Path", $newUserPath, "User")

Write-Host ""
Write-Host "Added to your user PATH:" -ForegroundColor Green
Write-Host "  $binPath"
Write-Host ""
Write-Host "Close this terminal and open a NEW PowerShell window, then run:  psql --version" -ForegroundColor Cyan
Write-Host ""
