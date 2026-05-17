# 🚀 SCSS Moderno · Guia Completo do Iniciante ao Avançado

![SCSS Banner](assets/images/banner.jpg)

[![SCSS](https://img.shields.io/badge/SCSS-Moderno-cc6699?style=for-the-badge&logo=sass)](https://sass-lang.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

## 📖 Sobre o Projeto

Este é um **projeto de portfólio completo** que demonstra de forma prática, visual e interativa **todas as funcionalidades do SCSS moderno** (Sass), organizado em três níveis de aprendizado:

| Nível | Descrição | Imagem |
|-------|-----------|--------|
| 🎯 **Iniciante** | Fundamentos essenciais (variáveis, nesting, interpolação, operadores) | ![Iniciante](assets/images/iniciante.jpg) |
| ⚙️ **Intermediário** | Mixins, loops, funções, condicionais, source maps | ![Intermediário](assets/images/intermediario.jpg) |
| 🚀 **Avançado** | Arquitetura 7-1, design tokens, CSS-in-JS, IA optimization | ![Avançado](assets/images/avancado.jpg) |

O projeto serve como **referência técnica completa** para desenvolvedores front-end, designers e entusiastas que desejam dominar o SCSS desde o básico até técnicas de ponta com inteligência artificial.

🔗 **Acesse o projeto ao vivo:** [GitHub Pages](https://alisson-aguiar.github.io/scss-moderno)

---

## ✨ Funcionalidades Demonstradas (30+ Exemplos Práticos)

### 🎯 Módulo Iniciante
| Funcionalidade | Descrição | Exemplo |
|----------------|-----------|---------|
| **Variáveis & Maps** | Armazenamento de valores reutilizáveis | `$primary: #7c3aed;` |
| **Nesting** | Organização hierárquica do CSS | `.card { &__title { } }` |
| **Interpolação** | Variáveis dentro de seletores | `.#{$theme}-mode { }` |
| **Operadores** | Cálculos matemáticos no CSS | `width: 100% - 20px;` |
| **Comentários** | Documentação profissional | `/// Comentário SassDoc` |
| **@use vs @import** | Sistema modular moderno | `@use 'variables' as *;` |

### ⚙️ Módulo Intermediário
| Funcionalidade | Descrição | Exemplo |
|----------------|-----------|---------|
| **Mixins com Parâmetros** | Blocos reutilizáveis de CSS | `@mixin button($bg, $color) { }` |
| **Loops (@for, @each, @while)** | Geração massiva de CSS | `@for $i from 1 through 12 { }` |
| **Funções Customizadas** | Cálculos dinâmicos complexos | `@function contrast($color) { }` |
| **Condicionais (@if, @else)** | Estilos dinâmicos | `@if $theme == 'dark' { }` |
| **@content Directive** | Blocos CSS dentro de mixins | `@include hover-effect { }` |
| **Source Maps** | Debug no código original | `sourceMap: true` |

### 🚀 Módulo Avançado
| Funcionalidade | Descrição | Exemplo |
|----------------|-----------|---------|
| **Placeholders & @extend** | Classes base sem CSS até uso | `%shadow-base { }` |
| **Arquitetura 7-1 + ITCSS** | Organização profissional | `scss/abstracts/, base/, components/` |
| **Design Tokens (W3C)** | Tokens multiplataforma | `{ "color": { "primary": { "$value": "#7c3aed" } } }` |
| **CSS-in-JS com SCSS Runtime** | Styled components com SCSS | `styled.button` com sintaxe SCSS |
| **IA Code Optimizer** | Otimização automática de código | Análise e sugestões inteligentes |
| **Build Otimizada (esbuild)** | Compilação ultra-rápida | `esbuild + sass` |

---

## 🎨 Demonstrações Interativas

O projeto inclui **demonstrações práticas** para cada funcionalidade:

- ✅ **Botões interativos** que aplicam mixins em tempo real
- ✅ **Gerador de grid** usando loops SCSS
- ✅ **Teste de contraste** com funções customizadas
- ✅ **Alternador de temas** com condicionais
- ✅ **Simulador de CLI** para gerar arquitetura 7-1
- ✅ **Preview de design tokens** seguindo padrão W3C
- ✅ **Otimizador com IA** que analisa e melhora código SCSS
- ✅ **Build progress** simulando esbuild + sass

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|------------|--------|-------------|
| **HTML5** | - | Estrutura semântica e acessível |
| **CSS3** | - | Design system com variáveis CSS |
| **JavaScript (Vanilla)** | ES6+ | Interatividade e demonstrações |
| **SCSS (conceitual)** | Dart Sass 1.x | Demonstração de sintaxe e boas práticas |
| **Google Fonts (Inter)** | - | Tipografia moderna e responsiva |
| **Font Awesome 6** | - | Ícones vetoriais profissionais |

> 💡 **Nota:** O projeto inclui blocos de código SCSS reais dentro da interface, permitindo copiar e testar cada exemplo.


---

## 🔧 Comandos para Instalação e Configuração

### 1. Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 14+)
- npm ou yarn

### 2. Criar projeto do zero

```bash
# Crie a pasta do projeto
mkdir meu-projeto-scss && cd meu-projeto-scss

# Inicializa o package.json
npm init -y

# Instala o compilador Sass (Dart Sass)
npm install sass --save-dev

# Instala ferramentas adicionais (opcional)
npm install -D vite                # Build tool
npm install -D sass-true           # Testes unitários
npm install -D sassdoc             # Documentação

# Cria estrutura de pastas (arquitetura 7-1)
mkdir -p src/scss/{abstracts,base,components,layout,pages,themes}
mkdir -p dist/css

# Cria arquivos principais
touch src/scss/abstracts/_variables.scss
touch src/scss/abstracts/_mixins.scss
touch src/scss/abstracts/_functions.scss
touch src/scss/main.scss