let revealObserver;

const observeReveals = (root = document) => {
  const targets = root.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (typeof IntersectionObserver === 'undefined') {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -10% 0px' });
  }

  targets.forEach(el => {
    if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });

  window.setTimeout(() => {
    targets.forEach(el => {
      if (!el.classList.contains('is-visible')) {
        el.classList.add('is-visible');
      }
    });
  }, 600);
};

const setActiveNav = () => {
  const body = document.body;
  const page = body.getAttribute('data-page') || 'home';
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  navLinks.forEach(link => {
    if (link.dataset.nav === page) {
      link.classList.add('is-active');
    }
    link.addEventListener('click', () => {
      document.getElementById('mobile-menu')?.classList.add('hidden');
    });
  });
};

const updateFooterYear = () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
};

const enableEmailObfuscation = () => {
  const protectedEmails = document.querySelectorAll('[data-email-user][data-email-domain]');
  protectedEmails.forEach(link => {
    const user = link.getAttribute('data-email-user');
    const domain = link.getAttribute('data-email-domain');
    const displayText = `${user} [at] ${domain.replace(/\./g, ' dot ')}`;
    link.textContent = displayText;
    link.setAttribute('aria-label', `${user} at ${domain}`);

    link.addEventListener('click', (event) => {
      event.preventDefault();
      const address = `${user}@${domain}`;
      link.textContent = address;
      link.href = `mailto:${address}`;
      window.location.href = link.href;
    }, { once: true });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  observeReveals();
  setActiveNav();
  updateFooterYear();
  enableEmailObfuscation();
});

window.toggleMobileMenu = function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
};
