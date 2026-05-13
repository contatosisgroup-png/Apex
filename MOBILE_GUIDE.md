# 📱 Guia de Responsividade e Mobile

## Breakpoints Utilizados

O site foi desenvolvido com abordagem mobile-first com os seguintes breakpoints:

| Dispositivo | Width | Características |
|------------|-------|-----------------|
| Mobile | 320px - 480px | Phones, phablets |
| Tablet | 481px - 768px | Small tablets |
| Large Tablet | 769px - 1024px | Tablets e iPads |
| Desktop | 1025px+ | Desktops e laptops |

## Otimizações por Dispositivo

### 📱 Mobile (320px - 480px)

**Tipografia:**
- H1: `clamp(2rem, 7vw, 3rem)`
- H2: `clamp(1.8rem, 5vw, 2.5rem)`
- Body: `0.95rem - 1rem`

**Layout:**
- Single column em todas as seções
- Hero sem imagem de fundo em telas muito pequenas (< 375px)
- Cards compactos com `padding: 1.2rem`
- Botões otimizados para toque (min 44x44px)

**Imagens:**
- Galeria: altura 160px
- Ícones de destaque: 60x60px
- Ícones de contato: 60x60px

**Performance:**
- Lazy loading em todas as imagens
- Imagens otimizadas do Unsplash
- Sem animações pesadas em dispositivos com `prefers-reduced-motion`

### 💻 Tablet (481px - 1024px)

**Layout:**
- Grids começam a se adaptar
- Hero: 2 colunas em tablets maiores
- Galeria: 2 colunas
- Serviços: 2 colunas

**Navegação:**
- Menu em linha (não colapsado, mas com font menor)
- Sem mudanças drásticas

### 🖥️ Desktop (1025px+)

**Layout Completo:**
- Hero: 1.4fr + 1fr (conteúdo + card)
- Serviços: 3 colunas
- Galeria: 4 colunas
- Destaques: 3 colunas
- Contato: 2 colunas (cards + form)

## Como Testar Responsividade

### Browser DevTools

1. **Chrome/Edge**: F12 → Ctrl + Shift + M (Toggle device toolbar)
2. **Firefox**: F12 → Ctrl + Shift + M
3. **Safari**: Cmd + Option + U (Web Inspector)

### Dispositivos para Teste

**Recomendado:**
- iPhone 12 (390x844px)
- iPhone 14 Pro (393x852px)
- Samsung Galaxy S21 (360x800px)
- iPad Air (820x1180px)
- iPad Pro (1024x1366px)

### Manual Testing Checklist

- [ ] Tipografia legível em todas as telas
- [ ] Sem scroll horizontal desnecessário
- [ ] Botões acessíveis (min 44x44px)
- [ ] Inputs com font 16px+ (evita zoom automático)
- [ ] Imagens carregam corretamente
- [ ] Footer é claro e compacto
- [ ] Navegação funciona bem
- [ ] Formulários são fáceis de preencher

## Performance Mobile

### Métricas Alvo

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### Otimizações Aplicadas

1. **Imagens:**
   - Lazy loading nativo (`loading="lazy"`)
   - Srcset não necessário (Unsplash oferece otimização)
   - Compressão automática

2. **CSS:**
   - Sem vendor prefixes desnecessários
   - Animations com GPU acceleration
   - Media queries eficientes

3. **JavaScript:**
   - Sem dependências externas
   - Event delegation para delegação de eventos
   - Sem inline scripts no HTML

4. **Caching:**
   - LocalStorage para agendamentos
   - Browser cache headers

## CSS Media Queries

```css
/* Mobile First */
/* Default styles for mobile */

/* Tablets */
@media (max-width: 768px) {
    /* Ajustes para tablets */
}

/* Desktops */
@media (min-width: 769px) {
    /* Layout desktop completo */
}
```

## Touch & Accessibility

### Touch-Friendly Design

- Botões: mín. 44x44px de área clicável
- Espaçamento entre elementos: ≥ 8px
- Links: suficientemente separados

### Keyboard Navigation

- Tab order lógico
- Skip link visível ao fazer Tab
- Focus states claramente visíveis
- Sem armadilhas de teclado

### Screen Reader

- Atributos `aria-label` em elementos interativos
- Semântica HTML apropriada
- Roles ARIA quando necessário
- Texto alternativo em imagens importantes

## Velocity & Network

### Otimizado para Conexões Lentas

- Tamanho total da página: ~50KB
- Sem request externo (exceto imagens Unsplash)
- CSS inline não necessário (inline é pior para cache)
- Sem bibliotecas de terceiros (Bootstrap, Tailwind, etc.)

### Teste com Throttling

**Chrome DevTools:**
1. F12 → Network tab
2. Em "Throttling" selecione:
   - "Slow 3G" (625kbps)
   - "Fast 3G" (1.6mbps)

## Print Friendly

O site é otimizado para impressão:
- Sem cores de fundo desnecessárias
- Tipografia apropriada para papel
- Sem elementos decorativos que prejudiquem impressão

```css
@media print {
    body { background: white; color: black; }
    a { text-decoration: underline; }
}
```

## Ferramentas Recomendadas

1. **Lighthouse** (Chrome DevTools)
2. **Mobile Friendly Test** (Google)
3. **WebPageTest**
4. **BrowserStack** (teste em dispositivos reais)
5. **Responsively App** (teste múltiplos breakpoints)

## Atualizações Futuras

- [ ] Service Workers para offline capability
- [ ] Progressive Web App (PWA)
- [ ] Dark mode CSS Media Queries
- [ ] Viewport-relative units testing
- [ ] Container queries quando mais suportadas

---

**Última atualização**: 13 de Maio de 2026
