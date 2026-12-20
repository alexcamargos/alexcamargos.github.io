# Manual QA Checklist

> **Projeto:** Portfolio - Alexsander Lopes Camargos  
> **Versão:** v1.0 - Angular SPA & Blog Editorial  
> **Data de Verificação:** ________________  
> **Testador:** ________________

---

## Instruções

Este checklist complementa os testes E2E automatizados com verificações visuais e de experiência do usuário que requerem julgamento humano.

**Legenda:**

- ✅ **Passou** - Funciona conforme esperado
- ❌ **Falhou** - Problema encontrado (documentar abaixo)
- ⚠️ **Parcial** - Funciona com ressalvas
- ⏭️ **N/A** - Não aplicável nesta versão

---

## 1. Visual & Design

### 1.1 Hero Section

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 1.1.1 | Tipografia do `h1` exibe primeira linha em peso 300 e segunda em peso 800 com ponto de destaque | | |
| 1.1.2 | Em paisagem `>= 1024px`, retrato WebP do hero encosta nas bordas esquerda e inferior sem sobrepor o título | | |
| 1.1.3 | Em modo retrato ou `< 1024px`, retrato do hero fica oculto e ação primária permanece acima da dobra | | |
| 1.1.4 | Botões "View Work"/"Ver Projetos" (`#projects`) e "View CV"/"Ver currículo" (`https://alcamargos.com/curriculo/`) respondem corretamente e têm contraste adequado | | |
| 1.1.5 | Espaçamento e elementos decorativos (marcas `+` e seta) permanecem equilibrados entre EN e PT nos dois temas | | |

### 1.2 Typography & Readability

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 1.2.1 | Fontes carregam corretamente (sem fallback para serif) | | |
| 1.2.2 | Contraste do texto está adequado para leitura prolongada | | |
| 1.2.3 | Tamanho de fonte está confortável em monitor 1080p | | |
| 1.2.4 | Line-height dos parágrafos permite leitura fluida | | |

### 1.3 Dark Mode Visual Quality

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 1.3.1 | Transição entre modos é suave (sem flash branco) | | |
| 1.3.2 | Cores do dark mode não são muito saturadas/cansativas | | |
| 1.3.3 | Todos os elementos mantêm legibilidade em dark mode | | |
| 1.3.4 | Sombras e bordas se adaptam corretamente | | |
| 1.3.5 | Cards de projeto mantêm destaque visual em dark mode | | |

---

## 2. Images & Media

### 2.1 Retrato e Imagens

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 2.1.1 | Apenas um retrato é exibido por layout (`hero-portrait-*.webp` em paisagem `>= 1024px` vs. `sobre.webp`/`sobre.png` na seção Sobre nos demais casos) | | |
| 2.1.2 | Variante WebP carrega corretamente com fallback PNG íntegro | | |
| 2.1.3 | Qualidade das imagens é adequada (sem pixelização) | | |
| 2.1.4 | Proporção das imagens está correta (sem distorção) e `sobre.webp` fica à direita da biografia em `>= 768px` e abaixo em telas menores | | |

### 2.2 Project Cards

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 2.2.1 | Thumbnails/ícones dos projetos carregam corretamente | | |
| 2.2.2 | Hover effects nos cards são intuitivos | | |
| 2.2.3 | Tags de tecnologia são legíveis | | |
| 2.2.4 | Descrições não estão cortadas ou truncadas | | |

---

## 3. Internationalization (i18n)

### 3.1 English Version

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 3.1.1 | Todas as seções estão 100% em inglês | | |
| 3.1.2 | Gramática está correta (sem erros óbvios) | | |
| 3.1.3 | Datas/números seguem formato internacional | | |

### 3.2 Portuguese Version

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 3.2.1 | Todas as seções traduzidas para português | | |
| 3.2.2 | Acentuação e caracteres especiais exibem corretamente | | |
| 3.2.3 | Tradução mantém o mesmo tom profissional | | |
| 3.2.4 | Não há textos "orphan" em inglês | | |

---

## 4. Responsive Design

### 4.1 Mobile (iPhone X / 375px)

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 4.1.1 | Menu hamburger é facilmente tocável (área de toque adequada) | | |
| 4.1.2 | Drawer de navegação desliza suavemente | | |
| 4.1.3 | Texto hero não transborda ou quebra feio | | |
| 4.1.4 | Botões têm tamanho mínimo de 44px | | |
| 4.1.5 | Scroll horizontal não aparece | | |
| 4.1.6 | Cards empilham corretamente em uma coluna | | |

### 4.2 Tablet (iPad / 768px)

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 4.2.1 | Grid de projetos se ajusta (2 colunas) | | |
| 4.2.2 | Navigation ainda funciona (desktop ou mobile?) | | |
| 4.2.3 | Imagens redimensionam proporcionalmente | | |

### 4.3 Desktop Wide (1440px+)

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 4.3.1 | Conteúdo não fica muito espalhado | | |
| 4.3.2 | Container max-width está adequado | | |
| 4.3.3 | Espaçamento lateral está balanceado | | |

---

## 5. Performance & UX

### 5.1 Loading Experience

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 5.1.1 | First Contentful Paint < 2s em 4G | | |
| 5.1.2 | Não há flash of unstyled content (FOUC) | | |
| 5.1.3 | Layout não "pula" após carregamento de imagens | | |
| 5.1.4 | Animações não causam jank/travamento | | |

### 5.2 Scroll Behavior

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 5.2.1 | Scroll smooth funciona ao clicar nos links | | |
| 5.2.2 | Header fixo não sobrepõe conteúdo após scroll | | |
| 5.2.3 | Anchor links param na posição correta | | |
| 5.2.4 | Back button do browser funciona após navegação | | |

---

## 6. Links & CTAs

### 6.1 Social Links

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 6.1.1 | GitHub abre o perfil correto em nova aba | | |
| 6.1.2 | LinkedIn abre o perfil correto em nova aba | | |
| 6.1.3 | Email abre o cliente de email com endereço preenchido | | |

### 6.2 Project Links

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 6.2.1 | Links de "GitHub" levam ao repositório correto em nova aba | | |
| 6.2.2 | Links de "Live Demo" (PyPI) abrem o pacote correto quando configurados | | |

---

## 7. Accessibility (Manual)

### 7.1 Keyboard Navigation

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 7.1.1 | Tab navega logicamente pelos elementos | | |
| 7.1.2 | Focus ring é visível em todos os elementos interativos | | |
| 7.1.3 | Skip link traduzido aparece no primeiro `Tab` e `Enter` move o foco para `<main>` | | |
| 7.1.4 | Menu móvel fecha com `Escape` devolvendo o foco ao botão de abrir menu | | |

### 7.2 Screen Reader

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 7.2.1 | Imagens têm alt text descritivo | | |
| 7.2.2 | ARIA labels e estados (`aria-pressed`, `aria-expanded`) nos controles traduzem corretamente | | |
| 7.2.3 | Hierarquia de headings faz sentido (h1→h2→h3) | | |

---

## 8. Blog (/blog e /blog/:slug)

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 8.1 | Carrossel de destaques pagina em blocos de 3, atualiza `?featured=` (limpo na página 1) e preserva foco nos limites | | |
| 8.2 | Contador de destaques e rótulos de interface alternam corretamente entre PT e EN (datas em `pt-BR` / `en-US`) | | |
| 8.3 | Listagem tabular exibe data abreviada, título, resumo e tags com contraste adequado nos dois temas | | |
| 8.4 | Markdown renderiza blocos de código (Prism com numeração de linhas) e fórmulas KaTeX inline e em bloco | | |
| 8.5 | Fórmulas largas mantêm rolagem horizontal própria sem vazar a largura da página e recebem foco via teclado | | |
| 8.6 | Título, resumo e corpo do artigo mantêm `lang="pt-BR"`, com título da aba atualizado na rota | | |
| 8.7 | Falha no carregamento de `articles.json` exibe alerta traduzido com botão funcional para tentar novamente | | |

---

## 9. Edge Cases

| # | Verificação | Status | Observações |
|---|-------------|--------|-------------|
| 9.1 | Página funciona com JavaScript desabilitado (fallback) | | |
| 9.2 | Comportamento com zoom 200% | | |
| 9.3 | Comportamento com ad-blocker ativo | | |
| 9.4 | Modo de leitura do browser funciona | | |

---

## Notas Gerais

### Problemas Encontrados

_Liste aqui qualquer problema identificado durante os testes:_

1.
2.
3.

### Sugestões de Melhoria

_Ideias para melhorar a experiência:_

1.
2.
3.

---

## Aprovação Final

| Aspecto | Aprovado | Comentários |
|---------|----------|-------------|
| Visual/Design | ☐ Sim / ☐ Não | |
| Funcionalidade | ☐ Sim / ☐ Não | |
| Mobile | ☐ Sim / ☐ Não | |
| Acessibilidade | ☐ Sim / ☐ Não | |
| Performance | ☐ Sim / ☐ Não | |

**Status Final:** ☐ Aprovado para Deploy / ☐ Requer Correções

**Assinatura:** ___________________________ **Data:** _______________
