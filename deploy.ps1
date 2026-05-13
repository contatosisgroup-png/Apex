# Script para fazer deployment no GitHub Pages (Windows PowerShell)
# Use: .\deploy.ps1

Write-Host "🚀 Iniciando deployment da Barbearia Apex..." -ForegroundColor Green
Write-Host ""

# Verificar se está no diretório correto
if (!(Test-Path "index.html")) {
    Write-Host "❌ Erro: index.html não encontrado. Execute este script na raiz do projeto." -ForegroundColor Red
    exit 1
}

# Verificar se tem mudanças
$status = git status --porcelain
if ($status) {
    Write-Host "📝 Mudanças detectadas. Preparando commit..." -ForegroundColor Yellow
    git add .
    $commit_msg = Read-Host "Digite a mensagem do commit"
    git commit -m $commit_msg
} else {
    Write-Host "✓ Repositório está sincronizado" -ForegroundColor Green
}

# Fazer push
Write-Host ""
Write-Host "📤 Fazendo push para GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Deployment concluído com sucesso!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📍 Próximos passos:" -ForegroundColor Yellow
    Write-Host "1. Acesse: https://github.com/seu-usuario/barbearia-apex"
    Write-Host "2. Vá para Settings → Pages"
    Write-Host "3. Selecione 'Deploy from a branch' e escolha 'main'"
    Write-Host "4. Clique Save"
    Write-Host "5. Seu site estará em: https://seu-usuario.github.io/barbearia-apex/"
    Write-Host ""
    Write-Host "Done! 🎉" -ForegroundColor Green
} else {
    Write-Host "❌ Erro ao fazer push. Verifique sua conexão e credenciais." -ForegroundColor Red
    exit 1
}
