/* ════════════════════════════════════════════
   CURSOR PERSONALIZADO
════════════════════════════════════════════ */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mouseX = 0, mouseY = 0;
let trailX = 0, trailY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

const hoverTargets = 'a, button, .card, .gal-item, .jam-card, .skill-tag, .cbtn, .video-wrap, img.zoomable, .video-controls button';
document.querySelectorAll(hoverTargets).forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('big'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('big'));
});

document.addEventListener('mouseleave', () => {
  cursor.style.opacity      = '0';
  cursorTrail.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity      = '1';
  cursorTrail.style.opacity = '1';
});


/* ════════════════════════════════════════════
   ESTRELLAS DE FONDO
════════════════════════════════════════════ */
(function generateStars() {
  const container = document.getElementById('stars');
  const TOTAL = 160;
  for (let i = 0; i < TOTAL; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const size = Math.random() * 2.5 + 0.5;
    const x    = Math.random() * 100;
    const y    = Math.random() * 100;
    const dur  = (Math.random() * 4 + 2).toFixed(1);
    const del  = (Math.random() * 6).toFixed(1);
    const op   = (Math.random() * 0.5 + 0.3).toFixed(2);
    star.style.cssText = `width:${size}px;height:${size}px;left:${x}%;top:${y}%;--dur:${dur}s;--del:${del}s;--op:${op};`;
    container.appendChild(star);
  }
})();


/* ════════════════════════════════════════════
   SCROLL REVEAL
════════════════════════════════════════════ */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  elements.forEach(el => observer.observe(el));
})();


/* ════════════════════════════════════════════
   NAV — ENLACE ACTIVO AL HACER SCROLL
════════════════════════════════════════════ */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function setActive() {
    let current = '';
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();


/* ════════════════════════════════════════════
   NAV — SOMBRA AL BAJAR
════════════════════════════════════════════ */
(function initNavScroll() {
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 60 ? '0 4px 30px rgba(0,0,0,0.6)' : 'none';
  }, { passive: true });
})();


/* ════════════════════════════════════════════
   SMOOTH SCROLL
════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ════════════════════════════════════════════
   PARALLAX HERO
════════════════════════════════════════════ */
(function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    hero.style.backgroundPositionY = `calc(50% + ${window.scrollY * 0.3}px)`;
  }, { passive: true });
})();


/* ════════════════════════════════════════════
   EFECTO TILT EN CARDS
════════════════════════════════════════════ */
(function initTilt() {
  document.querySelectorAll('.card, .jam-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
      const rotY = ((x - rect.width  / 2) / (rect.width  / 2)) *  6;
      card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();


/* ════════════════════════════════════════════
   PLAY OVERLAY EN VIDEOS CON CONTROLES
   - Controles de retroceso (-5s), play/pause y adelanto (+5s)
   - Videos expandibles en lightbox
   - Sin overlay de play duplicado
════════════════════════════════════════════ */
(function initVideoPlay() {
  document.querySelectorAll('.video-wrap').forEach(wrap => {
    const video = wrap.querySelector('video');
    const overlay = wrap.querySelector('.play-overlay');
    if (!video) return;

    // OCULTAR el overlay de play si existe
    if (overlay) {
      overlay.style.display = 'none';
    }

    // Crear controles de video si no existen
    let controls = wrap.querySelector('.video-controls');
    if (!controls) {
      controls = document.createElement('div');
      controls.className = 'video-controls';
      controls.innerHTML = `
        <button class="video-btn video-rewind" title="Retroceder 5 segundos">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2.5 2v6h6M2.66 15.57a10 10 0 1 0 .57-8.38"/>
            <text x="12" y="16" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">5</text>
          </svg>
        </button>
        <button class="video-btn video-play-pause" title="Play/Pause">
          <svg class="play-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="8,5 19,12 8,19"/>
          </svg>
          <svg class="pause-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style="display:none;">
            <rect x="6" y="5" width="4" height="14"/>
            <rect x="14" y="5" width="4" height="14"/>
          </svg>
        </button>
        <button class="video-btn video-forward" title="Adelantar 5 segundos">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38"/>
            <text x="12" y="16" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">5</text>
          </svg>
        </button>
        <button class="video-btn video-expand" title="Expandir video">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
          </svg>
        </button>
      `;
      wrap.appendChild(controls);
    }

    const playPauseBtn = controls.querySelector('.video-play-pause');
    const playIcon = playPauseBtn.querySelector('.play-icon');
    const pauseIcon = playPauseBtn.querySelector('.pause-icon');
    const rewindBtn = controls.querySelector('.video-rewind');
    const forwardBtn = controls.querySelector('.video-forward');
    const expandBtn = controls.querySelector('.video-expand');

    // Función para actualizar iconos
    function updatePlayPauseIcon() {
      if (video.paused) {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
      } else {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
      }
    }

    // Toggle play/pause
    function togglePlay(e) {
      e.stopPropagation();
      if (video.paused) {
        // Pausar todos los demás videos
        document.querySelectorAll('.video-wrap video').forEach(v => {
          if (v !== video) {
            v.pause();
            v.closest('.video-wrap').classList.remove('playing');
          }
        });
        video.play();
        wrap.classList.add('playing');
      } else {
        video.pause();
        wrap.classList.remove('playing');
      }
      updatePlayPauseIcon();
    }

    // Retroceder 5 segundos
    function rewind(e) {
      e.stopPropagation();
      video.currentTime = Math.max(0, video.currentTime - 5);
    }

    // Adelantar 5 segundos
    function forward(e) {
      e.stopPropagation();
      video.currentTime = Math.min(video.duration, video.currentTime + 5);
    }

    // Expandir video en lightbox
    function expandVideo(e) {
      e.stopPropagation();
      const lightbox = document.getElementById('lightbox');
      const lbImg = document.getElementById('lightboxImg');
      
      if (!lightbox || !lbImg) return;
      
      // Crear elemento de video temporal para el lightbox
      const lbVideo = document.createElement('video');
      lbVideo.src = video.src;
      lbVideo.controls = true;
      lbVideo.autoplay = true;
      lbVideo.style.maxWidth = '90vw';
      lbVideo.style.maxHeight = '88vh';
      lbVideo.style.objectFit = 'contain';
      lbVideo.style.border = '1px solid rgba(201, 168, 76, 0.3)';
      lbVideo.style.borderRadius = '4px';
      lbVideo.style.boxShadow = '0 0 60px rgba(155, 89, 182, 0.4)';
      
      // Reemplazar imagen por video en lightbox
      lbImg.style.display = 'none';
      lightbox.appendChild(lbVideo);
      
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
      
      // Cerrar lightbox
      function closeLightbox() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
        lbVideo.pause();
        setTimeout(() => {
          lbVideo.remove();
          lbImg.style.display = 'block';
        }, 300);
      }
      
      // Event listeners para cerrar
      const closeBtn = document.getElementById('lightboxClose');
      closeBtn.addEventListener('click', closeLightbox, { once: true });
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      }, { once: true });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
      }, { once: true });
    }

    // Event listeners
    playPauseBtn.addEventListener('click', togglePlay);
    rewindBtn.addEventListener('click', rewind);
    forwardBtn.addEventListener('click', forward);
    expandBtn.addEventListener('click', expandVideo);

    // Actualizar cuando el video termina
    video.addEventListener('ended', () => {
      wrap.classList.remove('playing');
      updatePlayPauseIcon();
    });

    // Click en el video (cuando está reproduciendo) → pausa
    video.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay(e);
    });

    // Inicializar iconos
    updatePlayPauseIcon();
  });
})();


/* ════════════════════════════════════════════
   LIGHTBOX PARA IMÁGENES
   - Todas las imágenes con clase .zoomable
   - Incluyendo las de la sección de ilustración (#ilustracion)
   - Y todas las imágenes en .gallery, .gal-item
════════════════════════════════════════════ */
(function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightboxImg');
  const lbClose  = document.getElementById('lightboxClose');

  if (!lightbox || !lbImg) return;

  function openLightbox(src, alt) {
    lbImg.src = src;
    lbImg.alt = alt || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    // Pequeño delay para limpiar el src (evita flash)
    setTimeout(() => { lbImg.src = ''; }, 300);
  }

  // Abrir al hacer click en cualquier img.zoomable
  // Esto incluye las imágenes de ilustración, personajes, y todas las demás
  document.querySelectorAll('img.zoomable').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(img.src, img.alt);
    });
  });

  // IMPORTANTE: También agregar a todas las imágenes dentro de .gallery y .gal-item
  // por si no tienen la clase .zoomable
  document.querySelectorAll('.gallery img, .gal-item img, #ilustracion img').forEach(img => {
    if (!img.classList.contains('zoomable')) {
      img.classList.add('zoomable');
    }
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(img.src, img.alt);
    });
  });

  // Manejar clicks en .gal-overlay (ilustración) ya que cubre la imagen
  document.querySelectorAll('.gal-overlay').forEach(overlay => {
    const img = overlay.parentElement.querySelector('img');
    if (!img) return;
    overlay.style.cursor = 'zoom-in';
    overlay.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(img.src, img.alt);
    });
  });

  // Cerrar con el botón ✕
  lbClose.addEventListener('click', closeLightbox);

  // Cerrar al hacer click en el fondo (fuera de la imagen)
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
})();