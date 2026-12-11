// ========================================
// MENÚ DE NAVEGACIÓN
// ========================================

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (toggle && nav) {
    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? '×' : '☰';
    });
}


// ========================================
// FORMULARIO DE CONTACTO POR WHATSAPP
// ========================================

const form = document.querySelector('#contact-form');

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.reportValidity()) {
            return;
        }

        // ========================================
        // COLOCA AQUÍ EL NÚMERO DE WHATSAPP
        // ========================================
        const numeroWhatsApp = "56979646332";

        const nombre = document.querySelector('#name').value.trim();
        const telefono = document.querySelector('#phone').value.trim();
        const correo = document.querySelector('#email').value.trim();
        const consulta = document.querySelector('#topic').value;
        const mensaje = document.querySelector('#message').value.trim();

        const texto = `Hola, Simbiótica Legal. Quisiera realizar una consulta.

DATOS DEL CLIENTE

Nombre: ${nombre}

Teléfono: ${telefono}

Correo electrónico: ${correo || "No proporcionado"}

TIPO DE CONSULTA

${consulta}

DETALLE DE LA CONSULTA

${mensaje}`;

        const mensajeCodificado = encodeURIComponent(texto);
        const url = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;

        window.open(url, '_blank');
    });
}


// ========================================
// BARRA SUPERIOR: OCULTAR AL BAJAR Y MOSTRAR AL SUBIR
// ========================================
(() => {
  const topbar = document.querySelector('.contact-topbar');
  if (!topbar) return;

  let lastScrollY = window.scrollY;
  let ticking = false;
  const threshold = 8;
  const hideAfter = 70;

  const updateTopbar = () => {
    const currentY = window.scrollY;
    const delta = currentY - lastScrollY;

    if (currentY <= hideAfter) {
      document.body.classList.remove('contact-bar-hidden');
    } else if (delta > threshold) {
      document.body.classList.add('contact-bar-hidden');
    } else if (delta < -threshold) {
      document.body.classList.remove('contact-bar-hidden');
    }

    lastScrollY = currentY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateTopbar);
      ticking = true;
    }
  }, { passive: true });
})();


// ========================================
// APARICIÓN DE TARJETAS Y SECCIONES AL DESPLAZARSE
// 🔧 IGNORA prefers-reduced-motion: la animación se ejecuta siempre.
// ========================================
(() => {
  const supportsIO = 'IntersectionObserver' in window;

  const selectors = [
    '.section-heading',
    '.cards .card',
    '.split > *',
    '.content-grid > *',
    '.lawyer-profile',
    '.faq details',
    '.form-shell',
    '.prose > *',
    '.side-box'
  ];

  const elements = [...document.querySelectorAll(selectors.join(','))];

  console.log('[reveal] elementos encontrados =', elements.length);

  if (elements.length === 0) {
    console.warn('[reveal] No se encontró ningún elemento. Revisa las clases del HTML.');
    return;
  }

  // 🔧 Si no hay IntersectionObserver, mostramos todo sin animación.
  //    Pero NO comprobamos prefers-reduced-motion.
  if (!supportsIO) {
    elements.forEach(el => el.classList.add('reveal-visible'));
    return;
  }

  elements.forEach((element) => {
    if (element.classList.contains('reveal-ready')) return;
    element.classList.add('reveal-ready');

    const siblings = element.parentElement ? [...element.parentElement.children] : [];
    const position = siblings.indexOf(element);
    const fromLeft = position % 2 === 0;
    element.classList.add(fromLeft ? 'reveal-from-left' : 'reveal-from-right');
    element.style.setProperty('--reveal-delay', `${Math.min(position % 3, 2) * 90}ms`);
  });

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.01,
    rootMargin: '0px 0px -20px 0px'
  });

  elements.forEach(el => observer.observe(el));
})();

// ========================================
// ANIMACIÓN DE ENTRADA DE PÁGINA
// ========================================
(() => {
  requestAnimationFrame(() => {
    document.body.classList.add('page-loaded');
  });
})();

// ========================================
// PRELOADER CON LOGO GIGANTE
// ========================================
(() => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  document.body.classList.add('preloading');

  // Tiempo mínimo que se ve el logo (ms). Ajusta a gusto.
  const MIN_DURATION = 1300;
  const start = performance.now();

  const finish = () => {
    const elapsed = performance.now() - start;
    const remaining = Math.max(0, MIN_DURATION - elapsed);

    setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.classList.remove('preloading');

      preloader.addEventListener('transitionend', () => {
        preloader.remove();
      }, { once: true });

      // Fallback por si transitionend no dispara
      setTimeout(() => preloader.remove(), 900);
    }, remaining);
  };

  if (document.readyState === 'complete') {
    finish();
  } else {
    window.addEventListener('load', finish, { once: true });
    // Fallback: si 'load' tarda demasiado, no bloquees al usuario
    setTimeout(finish, 3000);
  }
})();