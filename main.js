// ── PORTFÓLIO · Josfran Alexander Tovar ──
// main.js — Interatividade e comportamento da página

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. ACTIVE NAV LINK ON SCROLL ──
  // Destaca o link da sidebar correspondente à seção visível na tela

  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -50% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));


  // ── 2. SMOOTH SCROLL para links internos ──
  // Adiciona offset para compensar elementos fixos

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 30;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });


  // ── 3. ANIMAÇÃO DE ENTRADA DAS SEÇÕES ──
  // Cards e seções aparecem suavemente ao entrar na viewport

  const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animateOnScroll.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(
    '.skill-card, .timeline-item, .class-card, .achievement-card, .about-card, .recommendation-card'
  ).forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`;
    animateOnScroll.observe(el);
  });

  // Adiciona a classe que dispara a animação
  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .skill-card.visible,
      .timeline-item.visible,
      .class-card.visible,
      .achievement-card.visible,
      .about-card.visible,
      .recommendation-card.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
      }
    </style>
  `);


  // ── 4. TYPING EFFECT no hero-role ──
  // Escreve o texto do subtítulo com efeito de digitação

  const roleEl = document.querySelector('.hero-role');
  if (roleEl) {
    const originalText = roleEl.textContent;
    roleEl.textContent = '';
    roleEl.style.borderRight = '2px solid var(--accent)';
    roleEl.style.paddingRight = '4px';

    let i = 0;
    const type = () => {
      if (i < originalText.length) {
        roleEl.textContent += originalText[i];
        i++;
        setTimeout(type, 45);
      } else {
        // Remove cursor piscante depois de terminar
        setTimeout(() => {
          roleEl.style.borderRight = 'none';
        }, 1200);
      }
    };

    // Pequeno delay antes de começar
    setTimeout(type, 600);
  }


  // ── 5. YEAR DINÂMICO no footer ──
  // Atualiza o ano automaticamente

  const footerEl = document.querySelector('footer');
  if (footerEl) {
    const currentYear = new Date().getFullYear();
    footerEl.innerHTML = footerEl.innerHTML.replace('2026', currentYear);
  }

});
