param(
    [ValidateSet("original", "cyber")]
    [string]$Version = "cyber",

    [int]$Port = 4173
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$folder = Join-Path $root "versions\$Version"

if (-not (Test-Path $folder)) {
    Write-Error "Version folder '$folder' was not found."
    exit 1
}

Write-Host "Serving $Version version at http://127.0.0.1:$Port"
Write-Host "Press Ctrl+C to stop."
Set-Location $folder
python -m http.server $Port --bind 127.0.0.1
