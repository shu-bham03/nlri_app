# NLRI College Website - Project Verification Script
# This script verifies that all essential files are present

Write-Host "🔍 Verifying NLRI College Website Project Structure..." -ForegroundColor Cyan
Write-Host ""

$missingFiles = @()
$presentFiles = 0

# Essential files to check
$essentialFiles = @(
    "package.json",
    "tsconfig.json",
    "next.config.js",
    "tailwind.config.ts",
    ".env.example",
    "README.md",
    "SETUP_GUIDE.md",
    "BUILD_SUMMARY.md",
    "app\layout.tsx",
    "app\page.tsx",
    "app\error.tsx",
    "app\not-found.tsx",
    "app\sitemap.ts",
    "app\robots.ts",
    "app\about\page.tsx",
    "app\contact\page.tsx",
    "app\courses\page.tsx",
    "app\faculty\page.tsx",
    "app\events\page.tsx",
    "app\notices\page.tsx",
    "app\gallery\page.tsx",
    "app\auth\login\page.tsx",
    "app\dashboard\admin\page.tsx",
    "app\dashboard\editor\page.tsx",
    "app\dashboard\student\page.tsx",
    "lib\env.ts",
    "lib\utils.ts",
    "lib\errors.ts",
    "lib\theme.ts",
    "lib\directus\client.ts",
    "lib\directus\queries.ts",
    "lib\directus\types.ts",
    "lib\auth\types.ts",
    "lib\auth\client.ts",
    "lib\auth\server.ts",
    "lib\seo\meta.ts",
    "lib\seo\schema.ts",
    "lib\seo\default-metadata.ts",
    "components\navbar.tsx",
    "components\footer.tsx",
    "components\theme-toggle.tsx",
    "packages\ui\button.tsx",
    "packages\ui\card.tsx",
    "providers\theme-provider.tsx"
)

Write-Host "Checking essential files..." -ForegroundColor Yellow

foreach ($file in $essentialFiles) {
    if (Test-Path $file) {
        $presentFiles++
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        $missingFiles += $file
        Write-Host "  ❌ $file" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "VERIFICATION RESULTS" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Total Files Checked: $($essentialFiles.Count)" -ForegroundColor White
Write-Host "Files Present: $presentFiles" -ForegroundColor Green
Write-Host "Files Missing: $($missingFiles.Count)" -ForegroundColor $(if ($missingFiles.Count -eq 0) { "Green" } else { "Red" })

if ($missingFiles.Count -eq 0) {
    Write-Host ""
    Write-Host "🎉 SUCCESS! All essential files are present." -ForegroundColor Green
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Cyan
    Write-Host "  1. Copy .env.example to .env: cp .env.example .env" -ForegroundColor White
    Write-Host "  2. Fill in your Directus credentials in .env" -ForegroundColor White
    Write-Host "  3. Install dependencies: pnpm install" -ForegroundColor White
    Write-Host "  4. Read SETUP_GUIDE.md for detailed instructions" -ForegroundColor White
    Write-Host "  5. Start development server: pnpm dev" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host ""
    Write-Host "⚠️  WARNING: Some files are missing!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Missing Files:" -ForegroundColor Yellow
    foreach ($file in $missingFiles) {
        Write-Host "  - $file" -ForegroundColor Red
    }
    Write-Host ""
}

# Check if .env exists
Write-Host ""
Write-Host "Environment Configuration:" -ForegroundColor Cyan
if (Test-Path ".env") {
    Write-Host "  ✅ .env file exists" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  .env file not found" -ForegroundColor Yellow
    Write-Host "     Create it by copying: cp .env.example .env" -ForegroundColor White
}

# Check for node_modules
Write-Host ""
Write-Host "Dependencies:" -ForegroundColor Cyan
if (Test-Path "node_modules") {
    Write-Host "  ✅ node_modules directory exists" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  node_modules not found" -ForegroundColor Yellow
    Write-Host "     Install dependencies with: pnpm install" -ForegroundColor White
}

Write-Host ""
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ""
