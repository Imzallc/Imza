# Quick Deploy Script - Run in PowerShell
# This prepares your files for SCP upload

Write-Host "🚀 Preparing files for deployment..." -ForegroundColor Cyan

# Set project path
$projectPath = "e:\My Data\P-Projects\Imza\imza"
Set-Location $projectPath

# Clean up old deploy folder
if (Test-Path "deploy-temp") {
    Remove-Item -Recurse -Force "deploy-temp"
}

# Create deployment structure
Write-Host "📁 Creating deployment folder..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "deploy-temp\backend" | Out-Null

# Copy backend files
Write-Host "📦 Copying backend files..." -ForegroundColor Yellow
Copy-Item -Path "backend\src" -Destination "deploy-temp\backend\src" -Recurse
Copy-Item -Path "backend\package.json" -Destination "deploy-temp\backend\"
Copy-Item -Path "backend\package-lock.json" -Destination "deploy-temp\backend\"
Copy-Item -Path "backend\.env.production" -Destination "deploy-temp\backend\.env"

# Copy helper files
Write-Host "📦 Copying helper scripts..." -ForegroundColor Yellow
Copy-Item -Path "server-setup.sh" -Destination "deploy-temp\"
Copy-Item -Path "nginx-single-domain.conf" -Destination "deploy-temp\"

Write-Host "`n✅ Files prepared in deploy-temp folder!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Run: scp deploy-temp/server-setup.sh root@46.28.44.154:/root/"
Write-Host "2. Run: scp deploy-temp/nginx-single-domain.conf root@46.28.44.154:/root/"
Write-Host "3. Run: scp -r deploy-temp/backend root@46.28.44.154:/tmp/"
Write-Host "4. Run: scp -r dist root@46.28.44.154:/tmp/frontend"
Write-Host "5. SSH to server: ssh root@46.28.44.154"
