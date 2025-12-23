const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-image");
const modalInfo = document.getElementById("modal-info");
const closeBtn = document.getElementsByClassName("close")[0];
// Elementos para modo imagem expandida
const overlayBanner = document.getElementById('image-overlay-banner');
const backBtn = document.getElementById('image-back-btn');
const downloadBtn = document.getElementById('image-download-btn');
let imageHandlersBound = false;

function enterExpandedMode() {
    modal.classList.add('image-expanded');
}

function exitExpandedMode() {
    modal.classList.remove('image-expanded');
}

function openModal(card) {
    const cardImg = card.querySelector('img');
    const titleEl = card.querySelector('.bee-info h3');
    const authorEl = card.querySelector('.bee-info .bee-metadata:nth-of-type(1) span');
    const locationEl = card.querySelector('.bee-info .bee-metadata:nth-of-type(2) span');
    const hiddenInfo = card.querySelector('.hidden-info').innerHTML;

    // Imagem
    modalImg.src = cardImg.src;
    modalImg.alt = cardImg.alt;
    const fullSrc = cardImg.getAttribute('data-full') || cardImg.src;
    if (downloadBtn) {
        downloadBtn.href = fullSrc;
        try {
            const fname = (new URL(fullSrc, window.location.href)).pathname.split('/').pop() || 'imagem.jpg';
            downloadBtn.setAttribute('download', fname);
        } catch (e) {
            downloadBtn.setAttribute('download', 'imagem.jpg');
        }
    }

    // Preenche título/autor/local no rodapé
    const modalTitle = document.getElementById('modal-title');
    const modalAuthor = document.getElementById('modal-author');
    const modalLocation = document.getElementById('modal-location');
    if (modalTitle) modalTitle.textContent = titleEl ? titleEl.textContent : '';
    if (modalAuthor) modalAuthor.textContent = authorEl ? authorEl.textContent : '';
    if (modalLocation) modalLocation.textContent = locationEl ? locationEl.textContent : '';

    // Somente metadados detalhados no info (sem duplicar título/autor/local)
    modalInfo.innerHTML = `
        <div class="modal-metadata">
            ${hiddenInfo}
        </div>
    `;

    modal.classList.add('open');
    // No mobile, desativa o scroll da página ao abrir o modal
    if (window.matchMedia && window.matchMedia('(max-width: 768px)').matches) {
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
    }

    // Vincula handlers uma única vez
    if (!imageHandlersBound) {
        if (overlayBanner) overlayBanner.addEventListener('click', enterExpandedMode);
        if (modalImg) modalImg.addEventListener('click', enterExpandedMode);
        if (backBtn) backBtn.addEventListener('click', exitExpandedMode);
        imageHandlersBound = true;
    }
}

closeBtn.onclick = function() {
    modal.classList.remove('open');
    modal.classList.remove('image-expanded');
    // Restaura o scroll ao fechar
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
}

function toggleFilter() {
    document.getElementById("filterDropdown").classList.toggle("show");
}

document.addEventListener('click', function(event) {
    // Fecha modal ao clicar fora do conteúdo
    if (event.target === modal) {
        modal.classList.remove('open');
        modal.classList.remove('image-expanded');
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        return;
    }

    // Fecha dropdown do filtro ao clicar fora do ícone e fora do dropdown
    const clickedFilterIcon = !!event.target.closest('.filter-icon');
    const clickedFilterDropdown = !!event.target.closest('#filterDropdown');

    if (!clickedFilterIcon && !clickedFilterDropdown) {
        const dropdowns = document.getElementsByClassName('filter-dropdown');
        for (let i = 0; i < dropdowns.length; i++) {
            const openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
});


document.addEventListener('click', function(event) {
    if (event.target.closest('.like-button, .dislike-button, .like-comment-button, .dislike-comment-button')) {
        const button = event.target.closest('.like-button, .dislike-button, .like-comment-button, .dislike-comment-button');
        button.classList.toggle('active');
        button.classList.add('animate');
        setTimeout(() => {
            button.classList.remove('animate');
        }, 500);

        if (button.matches('.like-comment-button')) {
            const likeCount = button.querySelector('.like-count');
            likeCount.textContent = parseInt(likeCount.textContent) + 1;
        } else if (button.matches('.dislike-comment-button')) {
            const dislikeCount = button.querySelector('.dislike-count');
            dislikeCount.textContent = parseInt(dislikeCount.textContent) + 1;
        }
    }
});
