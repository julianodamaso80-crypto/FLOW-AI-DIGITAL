# COLOCAR-NO-AR.ps1
# FlowAI Digital — publica o site-v9 em producao
#
# Clique com o botao direito -> "Executar com PowerShell"
# (ou abra um terminal PowerShell nesta pasta e rode: .\COLOCAR-NO-AR.ps1)
#
# O que este script faz, em ordem:
#   1. Muda para a branch "main"
#   2. Traz a branch "site-v9-launch" (ja commitada) para dentro da main
#   3. Baixa o retrato + video do fechamento gerados no Higgsfield
#   4. Envia tudo para o GitHub -> dispara o deploy automatico no EasyPanel
#
# Pode rodar de novo sem problema se algo falhar no meio do caminho.

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

function Step($msg) {
    Write-Host ""
    Write-Host "==> $msg" -ForegroundColor Cyan
}

Step "Indo para a pasta do projeto"
Write-Host $root -ForegroundColor DarkGray

Step "Trocando para a branch main"
git checkout main
if ($LASTEXITCODE -ne 0) { Write-Host "Falhou ao trocar para main. Pare e me chame." -ForegroundColor Red; exit 1 }

Step "Trazendo o site-v9 para dentro da main (merge)"
git merge site-v9-launch
if ($LASTEXITCODE -ne 0) { Write-Host "Merge falhou (talvez ja tenha sido feito antes). Confira 'git log' e me chame se precisar." -ForegroundColor Yellow }

Step "Baixando retrato + video do fechamento (Higgsfield)"
if (Test-Path "site-v9\baixar-assets.ps1") {
    Push-Location site-v9
    try {
        & ".\baixar-assets.ps1"
    } catch {
        Write-Host "Nao consegui baixar a midia agora (sem internet ou link expirado). O site funciona normalmente sem ela — pode rodar este script de novo depois." -ForegroundColor Yellow
    }
    Pop-Location
    git add site-v9/public/scenes 2>$null
    $staged = git diff --cached --name-only
    if ($staged) {
        git commit -m "Adiciona midia do fechamento (retrato + video Higgsfield)"
    }
} else {
    Write-Host "site-v9\baixar-assets.ps1 nao encontrado — pulando." -ForegroundColor Yellow
}

Step "Enviando para o GitHub (dispara o deploy no EasyPanel)"
git push origin main
if ($LASTEXITCODE -ne 0) {
    Write-Host "O push falhou. Pode ser autenticacao do Git/GitHub — rode 'git push origin main' manualmente para ver o erro exato." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "PRONTO. O site-v9 foi enviado para o GitHub e o deploy automatico no EasyPanel deve comecar em instantes." -ForegroundColor Green
Write-Host "Em alguns minutos, confira em https://flowaidigital.com.br" -ForegroundColor Green
