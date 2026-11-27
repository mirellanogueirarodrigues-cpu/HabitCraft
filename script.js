
const progress = document.getElementById('progress');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

// Barra de progresso da página
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;

  const percent = max > 0
    ? (window.scrollY / max) * 100
    : 0;

  progress.style.width = percent + '%';
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

updateProgress();

// Menu responsivo
menuBtn.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');

  menuBtn.setAttribute('aria-expanded', String(opened));
  menuBtn.textContent = opened ? '×' : '☰';
});

// Fechar menu após clicar em uma seção
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');

    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  });
});

// Animação dos elementos ao aparecerem na tela
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Identificação da seção atual no menu
const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-links a');

const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(link => {
        link.classList.toggle(
          'active',
          link.getAttribute('href') === '#' + entry.target.id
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
