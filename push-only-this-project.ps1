param(
  [Parameter(Mandatory = $true)]
  [string]$RemoteUrl,

  [Parameter(Mandatory = $false)]
  [string]$Branch = "main",

  [Parameter(Mandatory = $false)]
  [string]$CommitMessage = "Complete PrimeTrade frontend assignment"
)

$ErrorActionPreference = "Stop"

$repoRoot = "C:\github"
$projectPath = "intern_ship/primetrade-assignment"

Set-Location $repoRoot

Write-Host "Repo root:" (Get-Location)

$existingOrigin = git remote get-url origin 2>$null
if (-not $existingOrigin) {
  Write-Host "Adding origin remote..."
  git remote add origin $RemoteUrl
} else {
  Write-Host "Origin already exists:" $existingOrigin
}

Write-Host "Staging only project folder..."
git add -- $projectPath

$changes = git diff --cached --name-only
if (-not $changes) {
  Write-Host "No staged changes found for $projectPath."
  exit 0
}

Write-Host "Committing changes..."
git commit -m $CommitMessage

Write-Host "Pushing to origin/$Branch ..."
git push -u origin $Branch

Write-Host "Done. Project folder pushed successfully."
