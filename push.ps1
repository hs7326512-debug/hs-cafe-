param(
  [string]$Message = "Update HS Cafe & Roastery website"
)

$gitCmd = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitCmd) {
  $candidates = @(
    "C:\Program Files\Git\cmd\git.exe",
    "C:\Program Files (x86)\Git\cmd\git.exe",
    "$env:LOCALAPPDATA\Programs\Git\cmd\git.exe"
  )
  foreach ($c in $candidates) {
    if (Test-Path $c) { $gitPath = $c; break }
  }
} else {
  $gitPath = $gitCmd.Source
}

if (-not $gitPath) {
  Write-Error "Git is not installed yet. Install Git first (winget install --id Git.Git -e)."
  exit 1
}

& $gitPath add .
& $gitPath status --short
$changes = & $gitPath status --porcelain
if (-not $changes) {
  Write-Output "No new changes to commit. Pushing current branch..."
} else {
  & $gitPath commit -m $Message
}
& $gitPath push -u origin main
