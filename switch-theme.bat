@echo off
setlocal

if "%1"=="brand" (
    copy /y "src\app\globals-brand.css" "src\app\globals.css" >nul
    echo.
    echo  Tema TERIKAT BRAND [Pop-Art Zine] aktif!
    echo  Logo ter/ikat bulat putih, warna brand asli magenta + hijau.
    echo.
) else if "%1"=="editorial" (
    copy /y "src\app\globals-editorial.css" "src\app\globals.css" >nul
    echo.
    echo  Tema EDITORIAL [Neo-Brutalism Serif] aktif!
    echo  Font Cormorant Garamond, warna crimson gelap, efek smooth hover.
    echo.
) else (
    echo.
    echo  Usage: switch-theme.bat brand
    echo         switch-theme.bat editorial
    echo.
)

echo  Refresh browser kamu ^(Ctrl+Shift+R^)
endlocal
