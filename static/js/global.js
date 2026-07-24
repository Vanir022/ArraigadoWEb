/* ===== TERMINAL ANIMATION ===== */
const terminalLines = [
    { type: 'prompt', text: '!dl https://youtube.com/watch?v=...' },
    { type: 'output info', text: '🔍 Analizando enlace...' },
    { type: 'output success', text: '✅ Video encontrado: "Lo-fi Beats Mix"' },
    { type: 'output', text: '📦 Descargando en calidad HD...' },
    { type: 'output success', text: '📤 ¡Listo! Enviando archivo (47 MB)' },
    { type: 'prompt', text: '!sticker' },
    { type: 'output info', text: '🖼️ Convirtiendo imagen a sticker...' },
    { type: 'output success', text: '✅ Sticker creado y enviado' },
    { type: 'prompt', text: '!mp3 https://youtube.com/watch?v=...' },
    { type: 'output info', text: '🎵 Extrayendo audio...' },
    { type: 'output success', text: '✅ Audio MP3 enviado (320kbps)' },
    { type: 'prompt', text: '!ai ¿Cómo funciona la fotosíntesis?' },
    { type: 'output info', text: '🤖 Generando respuesta con IA...' },
    { type: 'output', text: '💡 La fotosíntesis es el proceso por el cual...' },
];

function initTerminal() {
    const termBody = document.getElementById('terminalBody');
    if (!termBody) return;

    let index = 0;

    function appendLine() {
        if (index >= terminalLines.length) {
            index = 0;
            setTimeout(() => {
                termBody.innerHTML = '';
                appendLine();
            }, 2000);
            return;
        }

        const line = terminalLines[index];
        const el = document.createElement('div');
        el.className = 'terminal-line';
        el.style.animationDelay = '0ms';

        if (line.type.includes('prompt')) {
            el.innerHTML = `<span class="t-prompt">arraigado &gt;</span><span class="t-cmd">${line.text}</span>`;
        } else {
            const cls = line.type.includes('success') ? 't-success' : line.type.includes('info') ? 't-info' : 't-output';
            el.innerHTML = `<span class="${cls}" style="padding-left:24px">${line.text}</span>`;
        }

        termBody.appendChild(el);
        termBody.scrollTop = termBody.scrollHeight;
        index++;

        const delay = line.type.includes('prompt') ? 1200 : 600;
        setTimeout(appendLine, delay);
    }

    appendLine();
}

/* ===== STAT BARS ANIMATION ===== */
function initStatBars() {
    const bars = document.querySelectorAll('.stat-bar-fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                bar.style.width = bar.dataset.width;
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    bars.forEach(bar => observer.observe(bar));
}

/* ===== COMMAND SEARCH FILTER ===== */
function initCommandSearch() {
    const searchInput = document.getElementById('cmdSearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', () => {
        const q = searchInput.value.toLowerCase();
        document.querySelectorAll('.cmd-card').forEach(card => {
            const text = card.textContent.toLowerCase();
            card.closest('.cmd-row').style.display = text.includes(q) ? '' : 'none';
        });
    });
}

/* ===== CATEGORY TABS ===== */
function initCategoryTabs() {
    const tabs = document.querySelectorAll('.cat-tab');
    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const cat = tab.dataset.cat;
            document.querySelectorAll('.cmd-row').forEach(row => {
                row.style.display = (cat === 'all' || row.dataset.cat === cat) ? '' : 'none';
            });
        });
    });
}

/* ===== NAVBAR SCROLL ===== */
function initNavbarScroll() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        nav.style.background = window.scrollY > 40
            ? 'rgba(13, 15, 20, 0.97)'
            : 'rgba(13, 15, 20, 0.85)';
    }, { passive: true });
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
    initTerminal();
    initStatBars();
    initCommandSearch();
    initCategoryTabs();
    initNavbarScroll();
});
