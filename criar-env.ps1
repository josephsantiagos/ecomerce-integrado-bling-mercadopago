# Script para criar arquivo .env com credenciais do Bling
# Execute este script: .\criar-env.ps1

$envContent = @"
# Credenciais do Bling API
# Criado automaticamente em $(Get-Date -Format "dd/MM/yyyy HH:mm:ss")

# OPÇÃO 1: API Key (Recomendado - mais simples, sem OAuth)
# Descomente a linha abaixo e adicione sua API Key
# REACT_APP_BLING_API_KEY=sua_api_key_aqui

# OPÇÃO 2: OAuth (Client ID + Secret) - JÁ CONFIGURADO COM SUAS CREDENCIAIS
REACT_APP_BLING_CLIENT_ID=55cfe6a7e05fa93279c9889f5e49bfe83c08ccec
REACT_APP_BLING_CLIENT_SECRET=64a1f26c08657fe166be2acd37795a56d35d6be63c39c9991369082b574e
REACT_APP_BLING_REDIRECT_URI=http://localhost:3000/auth/bling/callback
REACT_APP_BLING_API_BASE_URL=https://api.bling.com.br/Api/v3
"@

if (Test-Path .env) {
    Write-Host "AVISO: O arquivo .env ja existe!" -ForegroundColor Yellow
    $resposta = Read-Host "Deseja sobrescrever? (S/N)"
    if ($resposta -ne "S" -and $resposta -ne "s") {
        Write-Host "Operacao cancelada." -ForegroundColor Red
        exit
    }
}

$envContent | Out-File -FilePath .env -Encoding UTF8
Write-Host "SUCESSO: Arquivo .env criado com sucesso!" -ForegroundColor Green
Write-Host ""
Write-Host "Proximos passos:" -ForegroundColor Cyan
Write-Host "1. Reinicie o servidor (Ctrl+C e depois npm start)" -ForegroundColor White
Write-Host "2. Os produtos devem aparecer automaticamente" -ForegroundColor White
Write-Host ""
Write-Host "Dica: Se preferir usar API Key (mais simples), edite o arquivo .env" -ForegroundColor Yellow

