@echo off
cd /d "%~dp0"
echo Publicando Mercury en el repositorio configurado...
git push -u origin main
if errorlevel 1 (
  echo.
  echo La publicacion no se ha completado. Inicia sesion en GitHub cuando se abra el navegador y vuelve a ejecutar este archivo.
) else (
  echo.
  echo Mercury se ha publicado correctamente en GitHub.
)
pause
