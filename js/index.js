// Dark Mode
const themeToggle = document.getElementById('themeToggle');
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
themeToggle.textContent = document.body.classList.contains('dark') ? '☀️ Light' : '🌙 Dark';
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
    themeToggle.textContent = document.body.classList.contains('dark') ? '☀️ Light' : '🌙 Dark';
});

// Copy code function
window.copyCode = function (btn) {
    const codeBlock = btn.parentElement.querySelector('pre');
    const text = codeBlock.innerText;
    navigator.clipboard.writeText(text);
    btn.textContent = '✅ Copiado!';
    setTimeout(() => btn.textContent = '📋 Copiar', 2000);
};

// Color Preview
const colors = ['#7c3aed', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#06b6d4'];
const previewDiv = document.getElementById('colorPreview');
colors.forEach(color => {
    const colorDiv = document.createElement('div');
    colorDiv.className = 'color-preview';
    colorDiv.style.backgroundColor = color;
    colorDiv.title = color;
    previewDiv.appendChild(colorDiv);
});

// Nesting Demo
document.getElementById('nestingDemoBtn')?.addEventListener('click', () => {
    document.getElementById('nestingDemo').innerHTML = `
📁 Estrutura SCSS Aninhada:
<pre style="color:#10b981; margin-top:0.5rem;">
.nav
  ├── &__list
  ├── &__item
  │   └── &--active
  └── &__link
      ├── &:hover
      └── &::before
</pre>`;
});

// Interpolation Demo
document.getElementById('interpolationDemoBtn')?.addEventListener('click', () => {
    const container = document.getElementById('interpolationDemo');
    container.innerHTML = '';
    for (let i = 1; i <= 6; i++) {
        const span = document.createElement('span');
        span.textContent = `Texto ${i}`;
        span.style.fontSize = `${12 + i}px`;
        span.style.padding = '0.5rem';
        span.style.background = 'var(--primary-light)';
        span.style.borderRadius = '8px';
        span.style.color = 'white';
        container.appendChild(span);
    }
});

// Calculator Demo
document.getElementById('calcDemoBtn')?.addEventListener('click', () => {
    const width = (6 / 12) * 100;
    document.getElementById('calcDemo').innerHTML = `📐 Coluna 6/12 = ${width}% de largura<br>🔢 Gap: 20px<br>📏 Padding: 16px (8px × 2)`;
});

// Mixin Button Demo
document.getElementById('mixinButtonDemo')?.addEventListener('click', () => {
    const box = document.getElementById('mixinDemoBox');
    box.innerHTML = '<button style="background:#7c3aed; color:white; padding:12px 24px; border:none; border-radius:8px; cursor:pointer; transition:all 0.3s;">Botão com Mixin SCSS</button>';
    const btn = box.querySelector('button');
    btn.onmouseenter = () => { btn.style.background = '#5b21b6'; btn.style.transform = 'translateY(-2px)'; };
    btn.onmouseleave = () => { btn.style.background = '#7c3aed'; btn.style.transform = 'translateY(0)'; };
});

// Loop Grid Demo
const loopGrid = document.getElementById('loopGridDemo');
for (let i = 1; i <= 6; i++) {
    const div = document.createElement('div');
    div.className = 'demo-grid-item';
    div.style.width = `calc(${i / 12 * 100}% - 0.8rem)`;
    div.textContent = `col-${i}`;
    loopGrid.appendChild(div);
}

// Loop Colors Demo
document.getElementById('loopColorsBtn')?.addEventListener('click', () => {
    const container = document.getElementById('loopColorsDemo');
    const colorMap = { primary: '#7c3aed', success: '#10b981', danger: '#ef4444', warning: '#f59e0b' };
    container.innerHTML = '';
    Object.entries(colorMap).forEach(([name, color]) => {
        const div = document.createElement('div');
        div.style.background = color;
        div.style.padding = '0.5rem 1rem';
        div.style.borderRadius = '8px';
        div.style.color = 'white';
        div.textContent = name;
        container.appendChild(div);
    });
});

// Function Demo
let isLight = true;
document.getElementById('functionDemoBtn')?.addEventListener('click', () => {
    const box = document.getElementById('functionDemoBox');
    const colors = ['#7c3aed', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#ffffff', '#000000'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    box.style.background = randomColor;
    const r = parseInt(randomColor.slice(1, 3), 16);
    const g = parseInt(randomColor.slice(3, 5), 16);
    const b = parseInt(randomColor.slice(5, 7), 16);
    const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
    box.style.color = brightness > 0.5 ? '#000' : '#fff';
    box.innerHTML = `Função contrast()<br>Cor: ${randomColor}<br>Texto: ${brightness > 0.5 ? 'Escuro' : 'Claro'}`;
});

// Conditional Demo
let currentTheme = 'light';
document.getElementById('conditionalDemoBtn')?.addEventListener('click', () => {
    const box = document.getElementById('conditionalDemoBox');
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    if (currentTheme === 'light') {
        box.style.background = '#fff';
        box.style.color = '#0f172a';
        box.style.border = '1px solid #e2e8f0';
        box.innerHTML = 'Tema Light (via @if)';
    } else {
        box.style.background = '#0f172a';
        box.style.color = '#fff';
        box.style.border = 'none';
        box.innerHTML = 'Tema Dark (via @else)';
    }
});

// Content Demo
document.getElementById('contentDemoBtn')?.addEventListener('click', () => {
    const box = document.getElementById('contentDemoBox');
    box.onmouseenter = () => { box.style.transform = 'scale(1.05)'; box.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)'; };
    box.onmouseleave = () => { box.style.transform = 'scale(1)'; box.style.boxShadow = 'none'; };
    box.innerHTML = '✨ Hover effect via @content (passe o mouse) ✨';
});

// Source Map Demo
document.getElementById('sourceMapDemoBtn')?.addEventListener('click', () => {
    document.getElementById('sourceMapDemo').innerHTML = `✓ Source map gerado: style.css.map
✓ Mapeamento: 127 linhas → 342 linhas SCSS
✓ Debug disponível no DevTools → "Sources" → "scss/"
✓ Caminho: /*# sourceMappingURL=style.css.map */`;
});

// Architecture Demo
document.getElementById('architectureDemoBtn')?.addEventListener('click', () => {
    document.getElementById('architectureDemo').innerHTML = `📁 Arquitetura 7-1 gerada com sucesso!

src/scss/
├── abstracts/     (6 arquivos gerados)
├── base/          (4 arquivos gerados)
├── components/    (8 arquivos gerados)
├── layout/        (5 arquivos gerados)
├── pages/         (3 arquivos gerados)
├── themes/        (2 arquivos gerados)
└── main.scss

✅ Projeto pronto para desenvolvimento!`;
});

// Design Tokens Preview
const tokensDiv = document.getElementById('tokensPreview');
tokensDiv.innerHTML = `
        <div style="background:#7c3aed; padding:0.5rem 1rem; border-radius:8px; color:white;">color.primary</div>
        <div style="background:#0ea5e9; padding:0.5rem 1rem; border-radius:8px; color:white;">color.secondary</div>
        <div style="background:#10b981; padding:0.5rem 1rem; border-radius:8px; color:white;">color.success</div>
        <div style="background:#1e293b; padding:0.5rem 1rem; border-radius:8px; color:white;">spacing.medium: 16px</div>
    `;

// Runtime CSS Demo
document.getElementById('runtimeCssBtn')?.addEventListener('click', () => {
    const container = document.getElementById('runtimeCssDemo');
    container.innerHTML = `
            <button id="runtimeButton" style="background:#7c3aed; color:white; padding:12px 24px; border:2px solid #7c3aed; border-radius:8px; cursor:pointer; transition:all 0.3s;">
                Componente CSS-in-JS
            </button>
        `;
    const btn = document.getElementById('runtimeButton');
    btn.onmouseenter = () => { btn.style.transform = 'translateY(-2px)'; btn.style.boxShadow = '0 4px 12px rgba(124,58,237,0.3)'; };
    btn.onmouseleave = () => { btn.style.transform = 'translateY(0)'; btn.style.boxShadow = 'none'; };
});

// AI Optimizer
document.getElementById('aiOptimizeBtn')?.addEventListener('click', () => {
    const input = document.getElementById('aiInput').value;
    if (!input.trim()) {
        document.getElementById('aiOutput').innerHTML = '/* Cole algum código SCSS para otimização */';
        return;
    }
    let optimized = input;
    optimized = optimized.replace(/background-color:/g, 'background:');
    optimized = optimized.replace(/padding:\s*(\d+)px;\s*padding-left:\s*(\d+)px;\s*padding-right:\s*(\d+)px;/g, 'padding: $1px $3px;');
    optimized = optimized.replace(/margin:\s*(\d+)px;\s*margin-top:\s*(\d+)px;/g, 'margin: $2px $1px $1px $1px;');
    optimized += '\n\n/* 🤖 IA Optimization: Propriedades simplificadas, shorthands aplicados */\n/* 💡 Economia estimada: 25-35% do código */';
    document.getElementById('aiOutput').innerHTML = optimized;
});

// Build Progress
document.getElementById('buildBtn')?.addEventListener('click', () => {
    let progress = 0;
    const interval = setInterval(() => {
        progress += 20;
        document.getElementById('buildProgress').style.width = progress + '%';
        if (progress === 100) {
            clearInterval(interval);
            document.getElementById('buildStats').innerHTML = `✅ Build concluída em 147ms
📦 Tamanho: 24.3 KB (minificado)
⚡ Compressão: 62% de redução
🎯 Source maps gerados
🚀 Cache otimizado com esbuild
📊 Score Lighthouse: 98/100`;
        }
    }, 200);
});