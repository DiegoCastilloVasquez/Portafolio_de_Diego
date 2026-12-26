const projectsData = [
    {
        title: "Homenaje a Armor Mayhem",
        description: "Desarrollé un pequeño juego de disparos como homenaje al clásico juego Flash Armor Mayhem.",
        image: "https://raw.githubusercontent.com/DiegoCastilloVasquez/Homenaje_Armor_Mayhem/refs/heads/main/captura_1.png",
        technologies: ["HTML5", "CSS3", "JavaScript", "2D"],
        demoLink: "https://diegocastillovasquez.github.io/Homenaje_Armor_Mayhem",
        githubLink: "https://github.com/DiegoCastilloVasquez/Homenaje_Armor_Mayhem"
    },
    {
        title: "Pong Recreado",
        description: "Pong Recreado es una implementación moderna del clásico juego Pong, desarrollado con HTML5, CSS3 y JavaScript. Ofrece una experiencia de juego personalizable con diferentes opciones de configuración y controles ajustables.",
        image: "https://raw.githubusercontent.com/DiegoCastilloVasquez/Pong-Recreado/refs/heads/main/captura_1.png",
        technologies: ["HTML5", "CSS3", "JavaScript", "Canvas"],
        demoLink: "https://diegocastillovasquez.github.io/Pong-Recreado",
        githubLink: "https://github.com/DiegoCastilloVasquez/Pong-Recreado"
    },
    {
        title: "Martdown",
        description: "Editor de Markdown minimalista desarrollado para el Centro de Estudiantes de Matemática (CEM) y la Facultad de Ciencias Matemáticas (FCM) de la UNMSM. Facilita la escritura académica con soporte nativo para fórmulas matemáticas mediante TeX y diagramas Mermaid.",
        image: "https://raw.githubusercontent.com/DiegoCastilloVasquez/Martdown/refs/heads/main/captura.png",
        technologies: ["JavaScript", "HTML5", "CSS3", "Electron"],
        demoLink: "https://diegocastillovasquez.github.io/Pagina-Web-de-Martdown",
        githubLink: "https://github.com/DiegoCastilloVasquez/Martdown"
    },
    {
        title: "Laberinto",
        description: "Juego interactivo de laberintos desarrollado con lógica algorítmica y renderizado dinámico, enfocado en la exploración, resolución de caminos y una experiencia de usuario fluida.",
        image: "https://raw.githubusercontent.com/DiegoCastilloVasquez/Laberinto/refs/heads/main/captura.png",
        technologies: ["JavaScript", "HTML5", "CSS3"],
        demoLink: "https://diegocastillovasquez.github.io/Laberinto",
        githubLink: "https://github.com/DiegoCastilloVasquez/Laberinto"
    },
    {
        title: "Juego de la Vida de Conway",
        description: "Implementación interactiva del autómata celular de Conway en HTML5 Canvas 2D sin dependencias externas. Incluye pincel libre con algoritmo de Bresenham, estampado y rotación de patrones clásicos, bordes toroidales o cerrados, visualización de edad y estela celular, gráfica de población en tiempo real y tema claro/oscuro.",
        image: "https://raw.githubusercontent.com/DiegoCastilloVasquez/Juego_de_la_Vida_Conway/refs/heads/main/captura.png",
        technologies: ["JavaScript", "HTML5", "CSS3", "Canvas"],
        demoLink: "https://diegocastillovasquez.github.io/Juego_de_la_Vida_Conway",
        githubLink: "https://github.com/DiegoCastilloVasquez/Juego_de_la_Vida_Conway"
    }
];

const header = document.querySelector('header');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');
const hamburger = document.querySelector('.hamburger');
const themeToggle = document.getElementById('theme-toggle');

// Tema claro / oscuro
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('portfolio-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('portfolio-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// IntersectionObserver para animaciones al hacer scroll
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.14 });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// Header scroll & enlace activo
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);

    let current = '';
    document.querySelectorAll('section').forEach(section => {
        if (window.scrollY >= section.offsetTop - 220) {
            current = section.getAttribute('id');
        }
    });

    navLinksItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href').slice(1) === current);
    });
});

// Menú móvil
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

navLinksItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.textContent = '☰';
    });
});

// Modal de proyectos
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalTech = document.getElementById('modalTech');
const demoLink = document.getElementById('demoLink');
const githubLink = document.getElementById('githubLink');
const closeModalBtn = document.querySelector('.close-modal');
const projectCards = document.querySelectorAll('.project-card');

function openProjectModal(project) {
    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalTech.innerHTML = '';
    project.technologies.forEach(tech => {
        const span = document.createElement('span');
        span.className = 'tech-item';
        span.textContent = tech;
        modalTech.appendChild(span);
    });

    demoLink.href = project.demoLink;
    githubLink.href = project.githubLink;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

projectCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('.project-quick-links a')) return;
        const idx = Number(card.getAttribute('data-index'));
        const project = projectsData[idx];
        if (project) openProjectModal(project);
    });
});

closeModalBtn.addEventListener('click', closeProjectModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
});

// Filtro de proyectos
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');
        projectCards.forEach(card => {
            const match = filter === 'all' || card.getAttribute('data-category') === filter;
            card.style.display = match ? 'flex' : 'none';
        });
    });
});

// Modal de Email
const emailButton = document.getElementById('email-button');
const emailModal = document.getElementById('email-modal');
const closeEmailBtn = document.querySelector('.close-modal-button');
const copyEmailButton = document.getElementById('copy-email-button');
const emailAddressDisplay = document.getElementById('email-address-display');

function openEmailModal() {
    emailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeEmailModal() {
    emailModal.classList.remove('active');
    document.body.style.overflow = '';
}

emailButton.addEventListener('click', openEmailModal);
closeEmailBtn.addEventListener('click', closeEmailModal);
emailModal.addEventListener('click', (e) => {
    if (e.target === emailModal) closeEmailModal();
});

copyEmailButton.addEventListener('click', () => {
    navigator.clipboard.writeText(emailAddressDisplay.textContent).then(() => {
        copyEmailButton.innerHTML = '<i class="fas fa-check"></i> ¡Copiado!';
        copyEmailButton.classList.add('copied');
        setTimeout(() => {
            copyEmailButton.innerHTML = '<i class="far fa-copy"></i> Copiar Correo';
            copyEmailButton.classList.remove('copied');
        }, 2000);
    });
});

// Certificaciones optimizadas (3 filas)
document.addEventListener('DOMContentLoaded', () => {
    const TOTAL_CERTIFICADOS = 92;
    const certs = Array.from({ length: TOTAL_CERTIFICADOS }, (_, i) => `cer/${i + 1}.jpg`);

    const countEl = document.querySelector('.certificaciones-count');
    if (countEl) {
        countEl.textContent = `${certs.length} certificados verificados en formación continua`;
    }

    for (let i = certs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [certs[i], certs[j]] = [certs[j], certs[i]];
    }

    const lightbox = document.getElementById('lightbox');
    const lightboxStage = document.getElementById('lightbox-stage');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxThumbnails = document.getElementById('lightbox-thumbnails');

    let currentCertIndex = 0;
    let thumbnailsBuilt = false;
    let thumbButtons = [];

    function buildThumbnails() {
        const frag = document.createDocumentFragment();
        thumbButtons = certs.map((src, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'lightbox-thumb';
            btn.setAttribute('role', 'listitem');
            btn.setAttribute('aria-label', `Ver certificado ${idx + 1} de ${certs.length}`);
            btn.title = `Certificado ${idx + 1} de ${certs.length}`;

            const img = document.createElement('img');
            img.src = src;
            img.alt = `Miniatura certificado ${idx + 1}`;
            img.loading = 'lazy';
            img.decoding = 'async';

            btn.appendChild(img);
            btn.addEventListener('click', () => showCertificate(idx, true));
            frag.appendChild(btn);
            return btn;
        });

        lightboxThumbnails.appendChild(frag);
        thumbnailsBuilt = true;
    }

    function preloadCertificate(index) {
        const total = certs.length;
        const normalized = ((index % total) + total) % total;
        const img = new Image();
        img.src = certs[normalized];
    }

    function showCertificate(index, smoothScroll = true) {
        const total = certs.length;
        const nextIndex = ((index % total) + total) % total;

        if (thumbButtons[currentCertIndex]) {
            thumbButtons[currentCertIndex].classList.remove('active');
            thumbButtons[currentCertIndex].removeAttribute('aria-current');
        }

        currentCertIndex = nextIndex;
        lightboxImg.src = certs[currentCertIndex];
        lightboxImg.alt = `Certificado ${currentCertIndex + 1} de ${total}`;

        if (lightboxCounter) {
            lightboxCounter.textContent = `${currentCertIndex + 1} / ${total}`;
        }

        const activeThumb = thumbButtons[currentCertIndex];
        if (activeThumb) {
            activeThumb.classList.add('active');
            activeThumb.setAttribute('aria-current', 'true');
            const scrollThumb = () => {
                activeThumb.scrollIntoView({
                    behavior: smoothScroll ? 'smooth' : 'auto',
                    inline: 'center',
                    block: 'nearest'
                });
            };
            if (smoothScroll) {
                scrollThumb();
            } else {
                requestAnimationFrame(scrollThumb);
            }
        }

        preloadCertificate(currentCertIndex + 1);
        preloadCertificate(currentCertIndex - 1);
    }

    function openLightbox(index) {
        if (!thumbnailsBuilt) buildThumbnails();
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
        showCertificate(index, false);
    }

    function closeLightbox() {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => showCertificate(currentCertIndex - 1, true));
    lightboxNext.addEventListener('click', () => showCertificate(currentCertIndex + 1, true));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === lightboxStage) {
            closeLightbox();
        }
    });

    lightboxThumbnails.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            e.preventDefault();
            lightboxThumbnails.scrollLeft += e.deltaY;
        }
    }, { passive: false });

    let touchStartX = 0;
    let touchStartY = 0;

    lightboxStage.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });

    lightboxStage.addEventListener('touchend', (e) => {
        if (e.changedTouches.length !== 1) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
            showCertificate(currentCertIndex + (deltaX < 0 ? 1 : -1), true);
        }
    }, { passive: true });

    function populateRow(rowId, startIndex, list) {
        const track = document.querySelector(`#${rowId} .carousel-track`);
        if (!track) return;

        const createSet = () => {
            const frag = document.createDocumentFragment();
            list.forEach((src, offset) => {
                const certIndex = startIndex + offset;
                const img = document.createElement('img');
                img.src = src;
                img.alt = `Certificado ${certIndex + 1}`;
                img.loading = 'lazy';
                img.addEventListener('click', () => openLightbox(certIndex));
                frag.appendChild(img);
            });
            return frag;
        };

        track.appendChild(createSet());
        track.appendChild(createSet());
    }

    const size = Math.ceil(certs.length / 3);
    populateRow('row1', 0, certs.slice(0, size));
    populateRow('row2', size, certs.slice(size, size * 2));
    populateRow('row3', size * 2, certs.slice(size * 2));

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('show')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                showCertificate(currentCertIndex + 1, true);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                showCertificate(currentCertIndex - 1, true);
            }
            return;
        }

        if (e.key !== 'Escape') return;
        if (modal.classList.contains('active')) closeProjectModal();
        if (emailModal.classList.contains('active')) closeEmailModal();
    });
});
