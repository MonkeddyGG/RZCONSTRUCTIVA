document.addEventListener('DOMContentLoaded', () => {
    /* ======================================================================
       1. AÑO DINÁMICO EN EL FOOTER
       ====================================================================== */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    /* ======================================================================
       2. MENÚ MÓVIL RESPONSIVO Y HEADER STICKY
       ====================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.getElementById('header');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-xmark');
    });

    // Cerrar menú al hacer clic en un enlace (en móviles)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-xmark');
        });
    });

    // Sombra en header y enlace activo según scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 140;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    /* ======================================================================
       3. SLIDER AUTOMÁTICO EN EL HERO SECTION
       ====================================================================== */
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlider() {
        slideInterval = setInterval(nextSlide, 5500);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            const slideIndex = parseInt(dot.getAttribute('data-slide'), 10);
            showSlide(slideIndex);
            startSlider();
        });
    });

    if (slides.length > 0) {
        startSlider();
    }

    /* ======================================================================
       4. FILTRO DE GALERÍA Y LIGHTBOX MODAL
       ====================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // Lightbox para ver imágenes en grande
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h4').textContent;
            const desc = item.querySelector('p').textContent;

            lightboxImg.src = img.src;
            lightboxCaption.textContent = `${title} — ${desc}`;
            lightbox.classList.add('active');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

    /* ======================================================================
       5. FORMULARIO DE COTIZACIÓN CON REDIRECCIÓN A WHATSAPP (55 2993 4264)
       ====================================================================== */
    const quoteForm = document.getElementById('quote-form');
    const quoteFeedback = document.getElementById('quote-feedback');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('q-name').value.trim();
            const phone = document.getElementById('q-phone').value.trim();
            const service = document.getElementById('q-service').value;
            const type = document.getElementById('q-type').value;
            const city = document.getElementById('q-city').value;
            const area = document.getElementById('q-area').value || 'No especificada';
            const details = document.getElementById('q-details').value.trim();

            const waNumber = '525529934264';
            const message = `Hola *RZ Constructiva*, solicito una cotización:%0A%0A` +
                `*Nombre:* ${encodeURIComponent(name)}%0A` +
                `*Teléfono:* ${encodeURIComponent(phone)}%0A` +
                `*Servicio:* ${encodeURIComponent(service)}%0A` +
                `*Inmueble:* ${encodeURIComponent(type)}%0A` +
                `*Ubicación:* ${encodeURIComponent(city)}%0A` +
                `*Superficie aprox:* ${encodeURIComponent(area)} m²%0A` +
                `*Detalles:* ${encodeURIComponent(details)}`;

            quoteFeedback.textContent = 'Abriendo WhatsApp con los datos de tu cotización...';

            setTimeout(() => {
                window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
                quoteForm.reset();
                quoteFeedback.textContent = '¡Solicitud preparada! Envía el mensaje en WhatsApp para atención inmediata.';
            }, 600);
        });
    }

    /* ======================================================================
       6. FORMULARIO DE CONTACTO GENERAL
       ====================================================================== */
    const contactForm = document.getElementById('contact-form');
    const contactFeedback = document.getElementById('contact-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const cName = document.getElementById('c-name').value.trim();
            contactFeedback.textContent = `Gracias ${cName}, hemos recibido tu mensaje. Un asesor de RZ Constructiva te contactará pronto.`;
            contactForm.reset();
        });
    }
});