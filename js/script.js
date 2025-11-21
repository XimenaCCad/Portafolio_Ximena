/* ===== js/script.js - Optimized SPA code ===== */

/* Element refs */
const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const navList = document.getElementById('navList');
const menuToggle = document.getElementById('menu-toggle');
const themeToggle = document.getElementById('theme-toggle');
const yearEl = document.getElementById('year');

/* Show only selected section and update nav active state */
function showSection(id){
  pages.forEach(p => p.classList.remove('visible'));
  const target = document.getElementById(id);
  if (target) target.classList.add('visible');

  navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.section === id));

  // hide mobile nav after selection
  if (window.innerWidth < 700 && navList) navList.style.display = 'none';
}

/* Nav buttons (top) */
navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const section = btn.dataset.section;
    showSection(section);
  });
});

/* Buttons inside content with data-section (hero buttons, etc). Avoid double-binding nav buttons */
document.querySelectorAll('[data-section]').forEach(el => {
  if (el.classList && el.classList.contains('nav-btn')) return;
  el.addEventListener('click', (e) => {
    const target = e.currentTarget.dataset.section;
    if (target) showSection(target);
  });
});

/* Init on load */
document.addEventListener('DOMContentLoaded', () => {
  showSection('inicio');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
  }
});

/* Mobile menu toggle */
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    if (!navList) return;
    navList.style.display = navList.style.display === 'flex' ? 'none' : 'flex';
    navList.style.flexDirection = 'column';
    navList.style.background = 'var(--verde)';
    navList.style.padding = '10px';
    navList.style.borderRadius = '8px';
  });
}

/* Theme toggle */
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  });
}

/* Projects modal */
const projectImages = document.querySelectorAll('.project-card img');
const modal = document.getElementById('projectModal');
const modalImg = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

function openModal(imgEl){
  if (!modal || !modalImg) return;
  modalImg.src = imgEl.src;
  modalImg.alt = imgEl.alt || '';
  modalTitle.textContent = imgEl.dataset.title || '';
  modalDesc.textContent = imgEl.dataset.desc || '';
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  if (!modal) return;
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden','true');
  if (modalImg) modalImg.src = '';
  document.body.style.overflow = '';
}

projectImages.forEach(img => {
  img.addEventListener('click', () => openModal(img));
  img.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(img); });
});

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

/* Contact form validation */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();

    if (!name || !email || !message) {
      alert('Por favor completa todos los campos.');
      return;
    }
    if (!email.includes('@')) {
      alert('Por favor ingresa un correo válido que incluya @.');
      return;
    }

    alert('¡Mensaje enviado!');
    contactForm.reset();
  });
}

/* Accessibility: close modal with ESC */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

