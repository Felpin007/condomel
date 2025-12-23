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
        highContrastBtn.addEventListener('click', () => {
            body.classList.toggle('high-contrast');
        });
    }

    /* DALTONISMO */
    if (colorBlindToggleBtn && colorBlindOptions) {
        // Abre/fecha menu
        colorBlindToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            colorBlindOptions.classList.toggle('show');
        });

        // Aplica filtro
        colorBlindOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('button[data-filter]');
            if (!btn) return;

            const filter = btn.getAttribute('data-filter');

            // remove filtro atual
            body.removeAttribute('data-color-filter');

            if (filter && filter !== 'normal') {
                body.setAttribute('data-color-filter', filter);
            }

            colorBlindOptions.classList.remove('show');
        });

        // Fecha ao clicar fora
        document.addEventListener('click', (e) => {
            if (!colorBlindOptions.contains(e.target) &&
                e.target !== colorBlindToggleBtn &&
                !colorBlindToggleBtn.contains(e.target)) {
                colorBlindOptions.classList.remove('show');
            }
        });
    }
})();
