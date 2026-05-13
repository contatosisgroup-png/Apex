# 🚀 Como Fazer Deploy no GitHub

Seu repositório local está pronto! Siga os passos abaixo para publicar no GitHub.

## Passo 1: Criar um Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Faça login na sua conta
3. Clique em **"+"** no canto superior direito → **"New repository"**
4. Preencha os dados:
   - **Repository name**: `barbearia-apex`
   - **Description**: `Site profissional para Barbearia Apex com agendamento online`
   - **Public**: Selecione para compartilhar
   - **Initialize this repository with**: Deixe sem selecionar
5. Clique em **"Create repository"**

## Passo 2: Conectar Repositório Local ao GitHub

Após criar o repositório, você verá instruções. Execute no PowerShell:

```powershell
cd "c:\Users\j7843\Documents\site apex"

git remote add origin https://github.com/seu-usuario/barbearia-apex.git
git branch -M main
git push -u origin main
```

Substitua `seu-usuario` pelo seu username do GitHub.

## Passo 3: Autenticação

Na primeira vez, o Git pedirá suas credenciais GitHub:
- **Username**: seu username do GitHub
- **Password**: seu personal access token (não é a senha da conta!)

### Como criar um Personal Access Token:

1. Acesse [github.com/settings/tokens](https://github.com/settings/tokens)
2. Clique em **"Generate new token"**
3. Dê um nome: `Barbearia Apex Push`
4. Selecione o scope: `repo` (controle total de repositórios privados e públicos)
5. Clique em **"Generate token"**
6. **Copie e guarde o token** (não será mostrado novamente!)
7. Use este token como "password" ao fazer push

## Passo 4: Confirmar Deploy

Após executar o comando `git push`, você verá:
```
Enumerating objects: 7, done.
Counting objects: 100% (7/7), done.
Delta compression using up to 8 threads
Compressing objects: 100% (6/6), done.
Writing objects: 100% (7/7), done.
Total 7 (delta 0), reused 0 (delta 0), pack-reused 0
remote: Create a pull request for 'main' on GitHub by visiting:
remote: https://github.com/seu-usuario/barbearia-apex/pull/new/main
To https://github.com/seu-usuario/barbearia-apex.git
 * [new branch]      main -> main
branch 'main' -> set up to track remote tracking branch 'main' from 'origin'.
```

Parabéns! 🎉 Seu repositório está no GitHub!

## Passo 5: Habilitar GitHub Pages (Opcional)

Para hospedar o site grátis no GitHub Pages:

1. Vá para **Settings** → **Pages**
2. Em **Source**, selecione **Deploy from a branch**
3. Em **Branch**, selecione **main** e **/root**
4. Clique em **Save**
5. Aguarde ~1 minuto
6. Seu site estará disponível em: `https://seu-usuario.github.io/barbearia-apex/`

## Comandos Futuros

Após as configurações iniciais, para fazer updates:

```powershell
# Ver status dos arquivos modificados
git status

# Adicionar mudanças
git add .

# Fazer commit
git commit -m "Descrição da mudança"

# Enviar para GitHub
git push
```

## 🔗 Links Úteis

- [GitHub Help](https://docs.github.com/en)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub Pages](https://pages.github.com/)

## ⚠️ Dicas Importantes

1. **Nunca commitar senhas**: Senhas devem estar em `.env` (adicionado ao `.gitignore`)
2. **Mensagens descritivas**: Use commit messages claras
3. **Commits frequentes**: Faça commits pequenos e lógicos
4. **Pull antes de push**: Sempre faça `git pull` antes de `git push` em projetos colaborativos

---

**Precisando de ajuda?** Consulte a documentação oficial do GitHub ou entre em contato!
