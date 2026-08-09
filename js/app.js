/**
 * BODEGA ATENCIO - MAIN APPLICATION LOGIC
 * Dynamic Rendering, Search, Filtering, Modals, Slider & Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Application Components
  initThemeToggle();
  initNavbar();
  initHeroSlider();
  initProducts();
  initOffers();
  initPOS();
  initTestimonials();
  initGallery();
  initContactForm();
  initScrollTop();
});

/* --------------------------------------------------------------------------
   1. THEME TOGGLE (DARK / LIGHT MODE)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const html = document.documentElement;

  // Check saved theme or system preference
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    html.classList.add('dark');
    updateThemeIcons(true);
  } else {
    html.classList.remove('dark');
    updateThemeIcons(false);
  }

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = html.classList.toggle('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeIcons(isDark);
    });
  });
}

function updateThemeIcons(isDark) {
  const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
  toggleBtns.forEach(btn => {
    btn.innerHTML = isDark ? `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
      </svg>
    ` : `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
      </svg>
    `;
  });
}

/* --------------------------------------------------------------------------
   2. NAVBAR LOGIC & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileBtn.innerHTML = isOpen ? `
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      ` : `
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
      `;
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`;
      });
    });
  }
}

/* --------------------------------------------------------------------------
   3. HERO IMAGE SLIDER
   -------------------------------------------------------------------------- */
function initHeroSlider() {
  const sliderContainer = document.getElementById('heroSlider');
  const dotsContainer = document.getElementById('heroDots');
  if (!sliderContainer || !dotsContainer || !BODEGA_DATA.heroSlider) return;

  const images = BODEGA_DATA.heroSlider;
  let currentIndex = 0;

  // Build slides
  sliderContainer.innerHTML = images.map((img, index) => `
    <div class="hero-slide ${index === 0 ? 'active' : ''}" style="background-image: url('${img}')"></div>
  `).join('');

  // Build dots
  dotsContainer.innerHTML = images.map((_, index) => `
    <button class="hero-dot ${index === 0 ? 'active' : ''}" aria-label="Ver imagen ${index + 1}"></button>
  `).join('');

  const slides = sliderContainer.querySelectorAll('.hero-slide');
  const dots = dotsContainer.querySelectorAll('.hero-dot');

  function goToSlide(index) {
    slides[currentIndex].classList.remove('active');
    dots[currentIndex].classList.remove('active');
    currentIndex = index;
    slides[currentIndex].classList.add('active');
    dots[currentIndex].classList.add('active');
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => goToSlide(idx));
  });

  // Auto Play
  setInterval(() => {
    const nextIndex = (currentIndex + 1) % images.length;
    goToSlide(nextIndex);
  }, 5000);
}

/* --------------------------------------------------------------------------
   4. PRODUCTS ENGINE (FILTER, SEARCH & DETAIL MODAL)
   -------------------------------------------------------------------------- */
let activeCategory = 'Todos';
let searchQuery = '';

function initProducts() {
  renderCategoryTabs();
  renderProducts();

  const searchInput = document.getElementById('productSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderProducts();
    });
  }

  // Modal Setup
  initProductModal();
}

function renderCategoryTabs() {
  const tabsContainer = document.getElementById('categoryTabs');
  if (!tabsContainer) return;

  const categories = ['Todos', ...new Set(BODEGA_DATA.products.map(p => p.category))];

  tabsContainer.innerHTML = categories.map(cat => `
    <button class="tab-btn ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">
      ${cat}
    </button>
  `).join('');

  tabsContainer.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category');
      tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts();
    });
  });
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  const filtered = BODEGA_DATA.products.filter(product => {
    const matchesCategory = activeCategory === 'Todos' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery) ||
                          product.description.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 0; color: var(--color-text-muted);">
        <p style="font-size: 1.1rem;">No se encontraron productos que coincidan con tu búsqueda.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <div class="product-card" onclick="openProductModal(${product.id})">
      <div class="product-img-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" />
        ${product.offer ? `<span class="badge-offer">Oferta</span>` : ''}
        <span class="badge-category">${product.category}</span>
      </div>
      <div class="product-body">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">S/ ${product.price.toFixed(2)}</span>
          <button class="btn-whatsapp-sm" onclick="event.stopPropagation(); orderWhatsApp('${encodeURIComponent(product.name)}')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
            Consultar
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function orderWhatsApp(productName) {
  const text = `Hola Bodega Atencio, estoy interesado en consultar sobre el producto: ${decodeURIComponent(productName)}`;
  window.open(`https://wa.me/${BODEGA_DATA.business.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
}

// Product Detail Modal
function initProductModal() {
  const backdrop = document.getElementById('productModal');
  const closeBtn = document.getElementById('closeProductModal');

  if (backdrop && closeBtn) {
    closeBtn.addEventListener('click', () => {
      backdrop.classList.remove('active');
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove('active');
      }
    });
  }
}

window.openProductModal = function(id) {
  const product = BODEGA_DATA.products.find(p => p.id === id);
  if (!product) return;

  const backdrop = document.getElementById('productModal');
  const modalContent = document.getElementById('productModalBody');

  if (backdrop && modalContent) {
    modalContent.innerHTML = `
      <div class="modal-img-col">
        <img src="${product.image}" alt="${product.name}">
        ${product.offer ? `<span class="badge-offer" style="top: 1rem; left: 1rem; right: auto;">Oferta Especial</span>` : ''}
      </div>
      <div class="modal-body-col">
        <div style="font-size: 0.85rem; font-weight: 600; color: var(--color-gold); text-transform: uppercase; margin-bottom: 0.25rem;">
          ${product.category}
        </div>
        <h2 style="font-family: var(--font-heading); font-size: 2rem; color: var(--color-primary); margin-bottom: 0.5rem;">
          ${product.name}
        </h2>
        <div style="font-size: 1.8rem; font-weight: 300; margin-bottom: 1.25rem; color: var(--color-text-dark);">
          S/ ${product.price.toFixed(2)}
        </div>
        <p style="color: var(--color-text-muted); margin-bottom: 1.5rem; line-height: 1.6;">
          ${product.description}
        </p>

        ${product.tastingNotes ? `
          <div style="margin-bottom: 1rem;">
            <h4 style="font-weight: 700; color: var(--color-primary); display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.25rem;">
              ℹ️ Notas de Cata
            </h4>
            <p style="font-size: 0.9rem; color: var(--color-text-muted);">${product.tastingNotes}</p>
          </div>
        ` : ''}

        ${product.pairing ? `
          <div style="margin-bottom: 1.5rem;">
            <h4 style="font-weight: 700; color: var(--color-primary); display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.25rem;">
              🍽️ Maridaje Sugerido
            </h4>
            <p style="font-size: 0.9rem; color: var(--color-text-muted);">${product.pairing}</p>
          </div>
        ` : ''}

        <button onclick="orderWhatsApp('${encodeURIComponent(product.name)}')" class="btn-primary" style="width: 100%; justify-content: center; background-color: var(--color-whatsapp); margin-top: auto;">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
          Consultar por WhatsApp
        </button>
      </div>
    `;

    backdrop.classList.add('active');
  }
};

/* --------------------------------------------------------------------------
   5. OFFERS SECTION
   -------------------------------------------------------------------------- */
function initOffers() {
  const grid = document.getElementById('offersGrid');
  if (!grid || !BODEGA_DATA.promotions) return;

  grid.innerHTML = BODEGA_DATA.promotions.map(promo => `
    <div class="offer-card">
      <div class="offer-img-wrapper">
        <img src="${promo.image}" alt="${promo.title}" class="offer-img" loading="lazy" />
        <div class="offer-img-overlay"></div>
        <div class="offer-header-title">
          🏷️ ${promo.title}
        </div>
      </div>
      <div class="offer-body">
        <p class="offer-desc">${promo.description}</p>
        <a href="https://wa.me/${BODEGA_DATA.business.whatsapp}?text=${encodeURIComponent(`Hola, me interesa la promoción: ${promo.title}`)}" target="_blank" rel="noopener noreferrer" class="btn-gold">
          Lo quiero
        </a>
      </div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   6. POS SECTION
   -------------------------------------------------------------------------- */
function initPOS() {
  const grid = document.getElementById('posGrid');
  if (!grid || !BODEGA_DATA.pos) return;

  grid.innerHTML = BODEGA_DATA.pos.map(point => `
    <div class="pos-card">
      <h3 class="pos-title">${point.name}</h3>
      <div class="pos-info-list">
        <div class="pos-info-item">
          <span class="pos-info-icon">📍</span>
          <span>${point.address}</span>
        </div>
        <div class="pos-info-item">
          <span class="pos-info-icon">⏰</span>
          <span>${point.hours}</span>
        </div>
        <div class="pos-info-item">
          <span class="pos-info-icon">📞</span>
          <span>${point.phone}</span>
        </div>
      </div>
      <a href="${point.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="width: 100%; justify-content: center; border-color: var(--color-primary); color: var(--color-primary); margin-top: auto;">
        🧭 Ver en Google Maps
      </a>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   7. TESTIMONIALS SECTION
   -------------------------------------------------------------------------- */
function initTestimonials() {
  const grid = document.getElementById('testimonialsGrid');
  if (!grid || !BODEGA_DATA.testimonials) return;

  grid.innerHTML = BODEGA_DATA.testimonials.map(item => `
    <div class="testimonial-card">
      <div class="stars">${'★'.repeat(item.rating)}</div>
      <p class="testimonial-text">"${item.text}"</p>
      <div class="testimonial-author">${item.name}</div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   8. GALLERY & LIGHTBOX
   -------------------------------------------------------------------------- */
function initGallery() {
  const grid = document.getElementById('galleryGrid');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeLightbox = document.getElementById('closeLightbox');

  if (!grid || !BODEGA_DATA.gallery) return;

  grid.innerHTML = BODEGA_DATA.gallery.map((img, idx) => `
    <div class="gallery-item" onclick="openLightbox('${img}')">
      <img src="${img}" alt="Galería Bodega Atencio ${idx + 1}" class="gallery-img" loading="lazy" />
      <div class="gallery-overlay">
        <span class="gallery-btn-text">Ver imagen</span>
      </div>
    </div>
  `).join('');

  if (lightbox && lightboxImg && closeLightbox) {
    closeLightbox.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });
  }
}

window.openLightbox = function(imgSrc) {
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  if (lightbox && lightboxImg) {
    lightboxImg.src = imgSrc;
    lightbox.classList.add('active');
  }
};

/* --------------------------------------------------------------------------
   9. CONTACT FORM
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const alert = document.getElementById('contactAlert');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        if (alert) {
          alert.style.display = 'block';
          setTimeout(() => { alert.style.display = 'none'; }, 5000);
        }
        form.reset();
      }, 1200);
    });
  }
}

/* --------------------------------------------------------------------------
   10. SCROLL TO TOP
   -------------------------------------------------------------------------- */
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
