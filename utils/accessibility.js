/**
 * utils/accessibility.js
 * Unifica:
 * - Aumento/diminuição de fonte
 * - Alto contraste
 * - Filtros de daltonismo
 * Mantendo o mesmo estilinho em todas as páginas.
 */
(function () {
    const html = document.documentElement;
    const body = document.body;

    const increaseBtn = document.getElementById('increase-font');
    const decreaseBtn = document.getElementById('decrease-font');
    const highContrastBtn = document.getElementById('high-contrast');
    const colorBlindToggleBtn = document.getElementById('color-blind-toggle');
    const colorBlindOptions = document.getElementById('color-blind-options');

    // Se a barra não existe na página, não faz nada
    if (!increaseBtn && !decreaseBtn && !highContrastBtn && !colorBlindToggleBtn) {
        return;
    }

    /* CONTROLE DE FONTE (escala global) */
    let currentScale = 1;
    const MIN_SCALE = 0.9;
    const MAX_SCALE = 1.3;
    const STEP = 0.1;

    function applyFontScale() {
        html.style.fontSize = `${currentScale * 100}%`;
    }

    if (increaseBtn) {
        increaseBtn.addEventListener('click', () => {
            if (currentScale < MAX_SCALE) {
                currentScale = parseFloat((currentScale + STEP).toFixed(2));
                applyFontScale();
            }
        });
    }

    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', () => {
            if (currentScale > MIN_SCALE) {
                currentScale = parseFloat((currentScale - STEP).toFixed(2));
                applyFontScale();
            }
        });
    }

    /* ALTO CONTRASTE */
    if (highContrastBtn) {
        const navbar = document.getElementById('navbar');
        const contentWrapper = document.getElementById('content-wrapper');

        highContrastBtn.addEventListener('click', () => {
            body.classList.toggle('high-contrast');
            if (navbar) navbar.classList.toggle('high-contrast');
            if (contentWrapper) contentWrapper.classList.toggle('high-contrast');

            // Componentes extras (VLibras e Scroll)
            const scroll = document.getElementById('scroll');
            const libras = document.getElementById('libras');
            if (scroll) {
                scroll.classList.toggle('high-contrast');
                scroll.style.position = 'fixed';
            }
            if (libras) {
                libras.classList.toggle('high-contrast');
                libras.style.position = 'fixed';
            }

            // Adiciona bordas para melhor visibilidade em alto contraste
            const elements = document.querySelectorAll('.hero, .card, .pepta-section, main, footer, .scroll-to-top, nav, .bar, .auth-content, .auth-tabs, .bee-card, .content, .search-bar');
            elements.forEach(element => {
                if (element.style.border) {
                    element.style.border = '';
                    element.style.borderRadius = '';
                } else {
                    element.style.border = '1px solid var(--borda-color, #FFA000)';
                    element.style.borderRadius = '10px';
                }
            });
        });
    }

    /* DALTONISMO */
    if (colorBlindToggleBtn && colorBlindOptions) {
        const navbar = document.getElementById('navbar');
        const contentWrapper = document.getElementById('content-wrapper');
        const filters = ['protanopia', 'protanomaly', 'deuteranopia', 'deuteranomaly', 'tritanopia', 'tritanomaly', 'achromatopsia', 'achromatomaly'];

        // Abre/fecha menu
        colorBlindToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            colorBlindOptions.classList.toggle('hidden');
        });

        // Aplica filtro
        colorBlindOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-filter]');
            if (!btn) return;

            const filter = btn.getAttribute('data-filter');

            // remove filtro atual de todos os elementos necessários
            [navbar, contentWrapper].forEach(el => {
                if (el) {
                    el.classList.remove('color-blind-filter', ...filters);
                }
            });

            if (filter && filter !== 'normal') {
                [navbar, contentWrapper].forEach(el => {
                    if (el) {
                        el.classList.add('color-blind-filter', filter);
                    }
                });
            }

            colorBlindOptions.classList.add('hidden');
        });

        // Fecha ao clicar fora
        document.addEventListener('click', (e) => {
            if (!colorBlindOptions.contains(e.target) &&
                e.target !== colorBlindToggleBtn &&
                !colorBlindToggleBtn.contains(e.target)) {
                colorBlindOptions.classList.add('hidden');
            }
        });
    }
})();
