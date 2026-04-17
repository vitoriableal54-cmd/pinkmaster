/* ═══════════════════════════════════════════════
   PINK MASTER – script.js
   ═══════════════════════════════════════════════ */

/* ── NÚMERO WHATSAPP ────────────────────────── */
const WHATSAPP_NUMBER = '5583999990000'; // substitua pelo número real

function openWhatsApp(produto) {
  let msg = 'Olá! Vim pelo site da Pink Master e gostaria de mais informações.';
  if (produto) {
    msg = `Olá! Vim pelo site da Pink Master e tenho interesse no produto: *${produto}*. Poderia me dar mais informações?`;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
}

/* ── LOADER ─────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    // Dispara animações hero
    triggerHeroAnimations();
  }, 1900);
  document.body.style.overflow = 'hidden';
});

function triggerHeroAnimations() {
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) heroContent.style.animationPlayState = 'running';
}

/* ── CURSOR PERSONALIZADO ───────────────────── */
const cursor       = document.querySelector('.cursor');
const follower     = document.querySelector('.cursor-follower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Efeito hover nos elementos interativos
document.querySelectorAll('a, button, .product-card, .contato-card, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(2)';
    cursor.style.background = 'rgba(233,30,140,.4)';
    follower.style.transform = 'translate(-50%,-50%) scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = 'var(--pink)';
    follower.style.transform = 'translate(-50%,-50%) scale(1)';
  });
});

/* ── HEADER SCROLL ──────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
  highlightActiveNav();
});

/* ── NAV ACTIVE STATE ───────────────────────── */
function highlightActiveNav() {
  const sections = ['sobre', 'produtos', 'contato'];
  let current = '';

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) {
      current = id;
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-tab') === current);
  });
}

/* ── HAMBURGER MENU ─────────────────────────── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ── SCROLL SUAVE ───────────────────────────── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.getAttribute('data-tab');
    scrollToSection(id);
  });
});

/* ── PARTICLES ──────────────────────────────── */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#e91e8c','#f472b6','#fce7f3','#be185d','#ffd6e8'];
  const count  = 25;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    p.style.left   = Math.random() * 100 + '%';
    p.style.bottom = Math.random() * 20 + '%';
    p.style.setProperty('--dur',   (4 + Math.random() * 6) + 's');
    p.style.setProperty('--delay', (Math.random() * 6) + 's');
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width  = (4 + Math.random() * 6) + 'px';
    p.style.height = p.style.width;
    container.appendChild(p);
  }
}
createParticles();

/* ── FILTER DE PRODUTOS ─────────────────────── */
const filterBtns    = document.querySelectorAll('.filter-btn');
const productCards  = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.getAttribute('data-filter');

    // Botão ativo
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Animação de saída → entrada
    productCards.forEach((card, i) => {
      const cat = card.getAttribute('data-cat');
      if (filter === 'todos' || cat === filter) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        setTimeout(() => { card.style.display = 'none'; }, 300);
      }
    });
  });
});

// Inicializa estilos para transição
productCards.forEach(c => {
  c.style.transition = 'opacity .35s ease, transform .35s ease';
  c.style.opacity = '1';
});

/* ── REVEAL ON SCROLL ───────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Aplica reveal em elementos principais
function applyReveal() {
  const targets = [
    '.product-card',
    '.contato-card',
    '.sobre-text',
    '.value-item',
    '.section-header',
    '.banner-content',
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.08) + 's';
      revealObserver.observe(el);
    });
  });

  document.querySelectorAll('.sobre-visual').forEach(el => {
    el.classList.add('reveal-left');
    revealObserver.observe(el);
  });
}
applyReveal();

/* ── COUNTER ANIMATION (Sobre) ───────────────── */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = '+' + target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = '+' + Math.floor(current) + suffix;
    }
  }, 30);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const stats = entry.target.querySelectorAll('.sobre-stat strong');
      stats.forEach(stat => {
        const text = stat.textContent.trim();
        if (text.includes('5')) animateCounter(stat, 5, ' Anos');
        if (text.includes('200')) animateCounter(stat, 200, '');
        if (text.includes('98')) animateCounter(stat, 98, '%');
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const sobreSection = document.querySelector('.sobre-grid');
if (sobreSection) statsObserver.observe(sobreSection);

/* ── RIPPLE EFFECT em botões ─────────────────── */
document.querySelectorAll('.btn-primary, .btn-outline, .filter-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect = this.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute; width:${size}px; height:${size}px;
      border-radius:50%; background:rgba(255,255,255,.4);
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top - size/2}px;
      transform:scale(0); animation:rippleAnim .6s ease;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Adiciona keyframe de ripple via JS
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(2.5); opacity: 0; }
  }
`;
document.head.appendChild(style);

/* ── TILT SUAVE em product cards ─────────────── */
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width  / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── PARALLAX BLOB ──────────────────────────── */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  document.querySelectorAll('.hero-blob').forEach((blob, i) => {
    const speed = (i + 1) * 0.15;
    blob.style.transform += ` translateY(${scrolled * speed}px)`;
  });
});

/* ── LOG INICIAL ─────────────────────────────── */
console.log('%c💄 Pink Master – Site carregado com sucesso!', 
  'color:#e91e8c; font-size:14px; font-weight:bold;');