
document.addEventListener('DOMContentLoaded', () => {

  const progress = document.getElementById('progress');
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');

  // Verifica se os elementos principais existem
  if (!progress || !menuBtn || !navLinks) {
    console.error('HabitCraft: elementos do menu não encontrados.');
    return;
  }

  // Barra de progresso
  function updateProgress() {
    const max =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent = max > 0
      ? (window.scrollY / max) * 100
      : 0;

    progress.style.width = percent + '%';
  }

  window.addEventListener('scroll', updateProgress, {
    passive: true
  });

  updateProgress();

  // Menu para celular
  menuBtn.addEventListener('click', () => {
    const opened = navLinks.classList.toggle('open');

    menuBtn.setAttribute('aria-expanded', String(opened));
    menuBtn.textContent = opened ? '×' : '☰';
  });

  // Fechar menu depois de selecionar uma seção
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');

      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.textContent = '☰';
    });
  });

  // Animações ao rolar a página
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {

    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {
    revealElements.forEach(element => {
      element.classList.add('visible');
    });
  }

  // Destacar a seção atual no menu
  const sections = document.querySelectorAll('main section[id]');
  const links = document.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window) {

    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {

          links.forEach(link => {
            const target = link.getAttribute('href');

            link.classList.toggle(
              'active',
              target === '#' + entry.target.id
            );
          });

        }
      });
    }, {
      rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach(section => {
      activeObserver.observe(section);
    });
  }

});
