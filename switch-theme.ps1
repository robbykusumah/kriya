# ============================================================
# TERIKAT KRIYA ITB - Theme Switcher
# ============================================================
# Usage:
#   .\switch-theme.ps1 brand     → Tema TERIKAT original (Pop-Art Zine)
#   .\switch-theme.ps1 editorial → Tema Editorial Neo-Brutalism (Serif)
# ============================================================

param(
    [Parameter(Mandatory=$true)]
    [ValidateSet("brand","editorial")]
    [string]$Theme
)

$cssPath = "src\app\globals.css"
$brandPath = "src\app\globals-brand.css"
$editorialPath = "src\app\globals-editorial.css"

switch ($Theme) {
    "brand" {
        if (Test-Path $brandPath) {
            Copy-Item $brandPath $cssPath -Force
            Write-Host ""
            Write-Host "🎨 Tema TERIKAT BRAND (Pop-Art Zine) aktif!" -ForegroundColor Magenta
            Write-Host "   Logo ter/ikat klasik, warna magenta+hijau+kuning, font bold." -ForegroundColor Green
            Write-Host ""
        } else {
            Write-Host "❌ File $brandPath tidak ditemukan." -ForegroundColor Red
        }
    }
    "editorial" {
        if (Test-Path $editorialPath) {
            Copy-Item $editorialPath $cssPath -Force
            Write-Host ""
            Write-Host "📰 Tema EDITORIAL (Neo-Brutalism Serif) aktif!" -ForegroundColor Cyan
            Write-Host "   Font Cormorant Garamond, warna crimson gelap, efek liquid hover." -ForegroundColor Gray
            Write-Host ""
        } else {
            Write-Host "❌ File $editorialPath tidak ditemukan." -ForegroundColor Red
        }
    }
}

Write-Host "✅ Refresh browser Anda (Ctrl+Shift+R) untuk melihat perubahan." -ForegroundColor Yellow
