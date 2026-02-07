# Скрипт инициализации Git-репозитория (запускать после установки Git)
# Запуск: в папке worldClass выполнить .\init-git.ps1

Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git не найден. Сначала установите Git: https://git-scm.com/download/win" -ForegroundColor Red
    Write-Host "После установки закройте и снова откройте терминал." -ForegroundColor Yellow
    exit 1
}

if (Test-Path .git) {
    Write-Host "Репозиторий уже инициализирован." -ForegroundColor Yellow
    exit 0
}

Write-Host "Инициализация репозитория..." -ForegroundColor Cyan
git init

Write-Host "Добавление файлов..." -ForegroundColor Cyan
git add .

Write-Host "Первый коммит..." -ForegroundColor Cyan
git commit -m "Initial commit"

Write-Host "Готово. Репозиторий создан." -ForegroundColor Green
