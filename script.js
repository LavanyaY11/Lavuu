/* ══════════════════════════════════════════
   LAVANYA Y – PORTFOLIO  |  script.js
   ══════════════════════════════════════════ */

/* ── NAVBAR SCROLL EFFECT ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 300);
});

/* ── HAMBURGER MENU ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 5px)' : '';
  spans[1].style.opacity   = navLinks.classList.contains('open') ? '0' : '';
  spans[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

/* Close nav on link click */
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ── ACTIVE NAV LINK ── */
const sections = document.querySelectorAll('section[id]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── TYPEWRITER TAGLINE ── */
const tags = [
  'Electronics & Communication Engineering',
  'IoT Enthusiast',
  'Aspiring Developer',
  'Embedded Systems Explorer'
];
const tagEl = document.getElementById('tagScroll');
let tagIdx = 0, charIdx = 0, deleting = false;

function typeTag() {
  const current = tags[tagIdx];
  if (!deleting) {
    tagEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeTag, 2200);
      return;
    }
  } else {
    tagEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      tagIdx = (tagIdx + 1) % tags.length;
    }
  }
  setTimeout(typeTag, deleting ? 42 : 68);
}
typeTag();

/* ── BACK TO TOP ── */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── CONTACT FORM (mailto) ── */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name    = document.getElementById('cName').value.trim();
  const email   = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  if (!name || !email || !subject || !message) {
    showToast('Please fill in all fields.', 'error');
    return;
  }

  const mailto = `mailto:ly1710733@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Lavanya,\n\nName: ${name}\nEmail: ${email}\n\n${message}`)}`;
  window.location.href = mailto;
  showToast('Opening your email client…', 'success');
  this.reset();
});

/* ── TOAST NOTIFICATION ── */
function showToast(msg, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.cssText = `
    position: fixed; bottom: 90px; right: 30px; z-index: 9999;
    background: ${type === 'success' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)'};
    border: 1px solid ${type === 'success' ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'};
    color: ${type === 'success' ? '#86efac' : '#fca5a5'};
    padding: 12px 20px; border-radius: 8px;
    font-family: Inter, sans-serif; font-size: 0.88rem;
    backdrop-filter: blur(16px);
    transform: translateY(10px); opacity: 0;
    transition: all 0.3s ease;
    max-width: 280px;
  `;
  toast.textContent = msg;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ── ACTIVE NAV STYLE ── */
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: #fff !important; } .nav-links a.active::after { width: 100% !important; }`;
document.head.appendChild(style);

/* ── TILT EFFECT ON CARDS (subtle) ── */
document.querySelectorAll('.project-card, .cert-card, .skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

/* ── PARTICLES (subtle floating dots) ── */
(function createParticles() {
  const hero = document.querySelector('.hero-bg');
  if (!hero) return;
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      position: absolute;
      width: ${size}px; height: ${size}px;
      background: rgba(168,85,247,${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleDrift ${Math.random() * 10 + 8}s linear infinite;
      animation-delay: ${Math.random() * 8}s;
    `;
    hero.appendChild(p);
  }
  const pStyle = document.createElement('style');
  pStyle.textContent = `
    @keyframes particleDrift {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.4; }
      50%  { opacity: 0.8; }
      100% { transform: translateY(-120px) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.random() * 60 + 20}px) scale(0.5); opacity: 0; }
    }
  `;
  document.head.appendChild(pStyle);
})();
