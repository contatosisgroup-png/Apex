#!/bin/bash
# Script para fazer deployment no GitHub Pages
# Use este script para automatizar o processo

# Configurar e fazer push
echo "🚀 Iniciando deployment da Barbearia Apex..."
echo ""

# Verificar se está no diretório correto
if [ ! -f "index.html" ]; then
    echo "❌ Erro: index.html não encontrado. Execute este script na raiz do projeto."
    exit 1
fi

# Verificar se tem mudanças
if [ -z "$(git status --porcelain)" ]; then
    echo "✓ Repositório está sincronizado"
else
    echo "📝 Mudanças detectadas. Preparando commit..."
    git add .
    read -p "Digite a mensagem do commit: " commit_msg
    git commit -m "$commit_msg"
fi

# Fazer push
echo ""
echo "📤 Fazendo push para GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Deployment concluído com sucesso!"
    echo ""
    echo "📍 Próximos passos:"
    echo "1. Acesse: https://github.com/seu-usuario/barbearia-apex"
    echo "2. Vá para Settings → Pages"
    echo "3. Selecione 'Deploy from a branch' e escolha 'main'"
    echo "4. Clique Save"
    echo "5. Seu site estará em: https://seu-usuario.github.io/barbearia-apex/"
    echo ""
else
    echo "❌ Erro ao fazer push. Verifique sua conexão e credenciais."
    exit 1
fi

echo "Done! 🎉"
