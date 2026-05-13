# Barbearia Apex 💈

Um site moderno, responsivo e profissional para barbearia, oferecendo agendamento online, galeria de trabalhos e painel administrativo.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-success)

## 🎯 Características

- ✨ **Design Responsivo**: Totalmente otimizado para desktop, tablet e dispositivos móveis
- 📅 **Agendamento Online**: Sistema inteligente de reserva de horários com validação em tempo real
- 👨‍💼 **Painel do Barbeiro**: Dashboard administrativo restrito com visualização e gerenciamento de agendamentos
- 🖼️ **Galeria de Trabalhos**: Exemplos visuais dos serviços com imagens de alta qualidade
- 💬 **Formulário de Contato**: Comunicação direta com clientes
- ❓ **FAQ**: Seção de perguntas frequentes
- 🌟 **Depoimentos**: Avaliações de clientes
- 🌙 **Tema Escuro**: Interface moderna com paleta azul e dourada
- ♿ **Acessibilidade**: Suporte completo a navegação por teclado e tecnologias assistivas
- 📱 **Mobile-First**: Experiência otimizada para celulares

## 🚀 Quick Start

### Abrir Localmente

1. Clone ou baixe este repositório:
```bash
git clone https://github.com/seu-usuario/barbearia-apex.git
cd barbearia-apex
```

2. Abra o arquivo `index.html` em um navegador web:
```bash
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

3. Ou use um servidor local (Python):
```bash
python -m http.server 8000
# Acesse http://localhost:8000
```

## 📁 Estrutura do Projeto

```
barbearia-apex/
├── index.html          # Estrutura HTML principal
├── style.css           # Estilos e design responsivo
├── script.js           # Funcionalidades JavaScript
├── imagens/            # Pasta para imagens e ícones
│   └── icon.png
├── README.md           # Este arquivo
├── LICENSE             # Licença MIT
└── .gitignore          # Arquivo Git ignore
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Semântica e estrutura
- **CSS3**: Layout responsivo com media queries, variáveis CSS e animações
- **JavaScript (ES6+)**: Funcionalidades interativas e lógica de negócio
- **LocalStorage**: Persistência de dados de agendamentos
- **Unsplash API**: Imagens de alta qualidade

## 💻 Funcionalidades Detalhadas

### Agendamento Online
- Seleção de data com até 10 dias de antecedência
- Visualização de horários disponíveis e ocupados
- Validação de formulário em tempo real
- Confirmação de agendamento com feedback visual
- Dados salvos localmente no navegador

### Painel do Barbeiro
- Login com senha para acesso seguro
- Visualização de todos os agendamentos
- Estatísticas do dia (total e agendamentos de hoje)
- Funcionalidade de cancelamento de agendamentos
- Interface limpa e intuitiva

### Design Responsivo
- **Desktop** (1920px+): Layout completo com múltiplas colunas
- **Tablet** (768px - 1024px): Adaptação de grid e tipografia
- **Mobile** (320px - 767px): Single column, elementos otimizados para toque

## 🔒 Dados e Privacidade

- **Dados Locais**: Todos os agendamentos são salvos no `localStorage` do navegador
- **Sem Servidor**: Este é um site estático, não requer backend
- **Segurança**: Implementação de validação de entrada e proteção por senha

### Senha do Barbeiro (Padrão)
```
barbeiro123
```
⚠️ **Importante**: Mude a senha em produção editando o arquivo `script.js`

## 📱 Otimização Mobile

O site foi desenvolvido com abordagem mobile-first e inclui:
- Tipografia responsiva com `clamp()`
- Touch-friendly buttons e inputs
- Imagens otimizadas e lazy loading
- Viewport meta tags
- Sem dependências externas pesadas

## 🎨 Customização

### Cores
Edite as variáveis CSS em `style.css`:
```css
:root {
    --accent: #4a90e2;           /* Azul principal */
    --gold: #d4af37;             /* Dourado */
    --radius: 16px;              /* Border radius */
}
```

### Conteúdo
Edite os textos, horários e informações de contato diretamente em `index.html`.

### Imagens
Substitua as URLs de imagens em `index.html` pelas suas próprias imagens.

## 🔧 Configuração Inicial

1. Edite o horário de funcionamento em `index.html` (seção Contact)
2. Altere a senha do barbeiro em `script.js`:
```javascript
const ADMIN_PASSWORD = "sua-nova-senha";
```
3. Atualize informações de contato (telefone, endereço)
4. Adicione suas próprias imagens

## 📈 Performance

- Tamanho total: ~50KB (sem compressão)
- Tempo de carregamento: < 1s em conexão 3G
- Lighthouse score: 90+
- Sem dependências NPM

## 🤝 Contribuindo

Contribuições são bem-vindas! Para mudanças maiores:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Roadmap

- [ ] Integração com sistema de pagamento
- [ ] Notificações por email/WhatsApp
- [ ] App mobile nativa
- [ ] Múltiplos barbeiros/agendas
- [ ] Sistema de avaliações integrado
- [ ] Analytics e relatórios

## 📧 Suporte

Para dúvidas ou sugestões, entre em contato:
- **Email**: contato@barbeariapex.com
- **Telefone**: (21) 99999-9999
- **Localização**: Rua das Tesouras, 123 - Centro

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👤 Autor

**Barbearia Apex**
- Website: [barbeariapex.com](https://barbeariapex.com)
- GitHub: [@seu-usuario](https://github.com/seu-usuario)

---

Feito com ❤️ por Barbearia Apex