/* ===========================
   OJT E-PORTFOLIO — script.js
=========================== */

// ===== PAGE TRANSITION =====
const transStyle = document.createElement('style');
transStyle.textContent = `
  #page-transition {
    position: fixed;
    inset: 0;
    background: var(--cream, #f7f3ee);
    z-index: 9998;
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.35s ease;
  }
  #page-transition.fade-in  { opacity: 1; pointer-events: all; }
  #page-transition.fade-out { opacity: 0; }
  body { opacity: 0; transition: opacity 0.35s ease; }
  body.visible { opacity: 1; }
`;
document.head.appendChild(transStyle);

const overlay = document.createElement('div');
overlay.id = 'page-transition';
document.body.appendChild(overlay);

window.addEventListener('load', () => {
  document.body.classList.add('visible');
});

document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');
  if (
    !href ||
    href.startsWith('#') ||
    href.startsWith('http') ||
    href.startsWith('mailto') ||
    link.target === '_blank'
  ) return;

  e.preventDefault();
  overlay.classList.add('fade-in');
  document.body.style.opacity = '0';

  setTimeout(() => {
    window.location.href = href;
  }, 350);
});

document.addEventListener('DOMContentLoaded', () => {

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (
      href === currentPage ||
      (currentPage === '' && href === 'index.html')
    ) {
      link.classList.add('active');
    }
  });

  // ===== MOBILE MENU TOGGLE =====
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (
        !hamburger.contains(e.target) &&
        !navLinks.contains(e.target)
      ) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      }
    });
  }

  // ===== FADE-IN ON SCROLL =====
  const fadeEls = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(el => observer.observe(el));

  // ===== SKILL BAR ANIMATION =====
  const skillFills = document.querySelectorAll('.skill-fill');

  if (skillFills.length > 0) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fill   = entry.target;
          const target = fill.getAttribute('data-width');
          fill.style.setProperty('--target-width', target);
          setTimeout(() => fill.classList.add('animated'), 200);
          skillObserver.unobserve(fill);
        }
      });
    }, { threshold: 0.3 });

    skillFills.forEach(fill => skillObserver.observe(fill));
  }

  // ===== NAV SHADOW ON SCROLL =====
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.style.boxShadow = '0 4px 24px rgba(61,46,38,0.1)';
    } else {
      nav.style.boxShadow = 'none';
    }
  });

  // ===========================
  //   PDF MODAL FUNCTIONALITY
  // ===========================
  const modal      = document.getElementById('pdfModal');
  const modalTitle = document.getElementById('modalTitle');
  const pdfViewer  = document.getElementById('pdfViewer');

  // Exit early if modal elements don't exist on this page
  if (!modal || !pdfViewer) return;

  const closeBtn        = modal.querySelector('.close-btn');
  const modalOverlay    = modal.querySelector('.pdf-modal-overlay');
  const modalContainer  = modal.querySelector('.pdf-modal-container');

  // --- Open ---
  function openPDF(pdfFile, title) {
    modalTitle.textContent = title;
    pdfViewer.src = pdfFile;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // --- Close ---
  function closePDF() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { pdfViewer.src = ''; }, 400);
  }

  // Clicking any pdf-card (or its view-btn) opens the modal
  document.querySelectorAll('.pdf-card').forEach(card => {
    card.addEventListener('click', () => {
      const pdfFile = card.getAttribute('data-pdf');
      const title   = card.getAttribute('data-title');
      if (pdfFile && title) openPDF(pdfFile, title);
    });
  });

  // Close triggers
  closeBtn?.addEventListener('click', closePDF);
  modalOverlay?.addEventListener('click', closePDF);

  // ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closePDF();
  });

  // Prevent clicks inside container from bubbling to overlay
  modalContainer?.addEventListener('click', (e) => e.stopPropagation());

}); // end DOMContentLoaded
