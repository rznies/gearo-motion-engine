document.documentElement.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const navLinks = document.querySelector('[data-nav-links]');
const dialog = document.querySelector('#quote-dialog');
const quoteForm = document.querySelector('#quote-form');

const updateHeader = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 12);
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const closeMenu = () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  navLinks.classList.remove('is-open');
  document.body.classList.remove('menu-open');
};

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navLinks.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
navLinks.querySelector('[data-quote]').addEventListener('click', closeMenu);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navLinks.classList.contains('is-open')) {
    closeMenu();
    menuToggle.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) closeMenu();
});

const revealItems = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -35px' });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const counters = document.querySelectorAll('[data-counter]');

const setCounterFinal = (counter) => {
  counter.textContent = counter.dataset.counter;
};

const animateCounter = (counter) => {
  const target = Number(counter.dataset.counter);
  if (reducedMotion.matches) {
    setCounterFinal(counter);
    return;
  }

  const duration = 1100;
  const start = performance.now();
  counter.textContent = '0';

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    counter.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach((counter) => counterObserver.observe(counter));
} else {
  counters.forEach(setCounterFinal);
}

const hotspotContent = {
  spindle: {
    label: 'PRECISION SPINDLE',
    title: 'Built for repeatable accuracy.',
    copy: 'Explore specifications directly with the manufacturer, not through a sales layer.'
  },
  control: {
    label: 'OPERATOR CONTROL',
    title: 'Clear control. Confident output.',
    copy: 'Review the actual configuration and operator requirements before you request a quote.'
  },
  table: {
    label: 'WORKING TABLE',
    title: 'Space for serious work.',
    copy: 'Match travel, load, and tooling to your production needs with direct guidance.'
  }
};

const hotspotCard = document.querySelector('.hotspot-card');
const hotspotButtons = document.querySelectorAll('[data-hotspot]');

hotspotButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const content = hotspotContent[button.dataset.hotspot];
    hotspotButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('is-active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    hotspotCard.querySelector('[data-hotspot-label]').textContent = content.label;
    hotspotCard.querySelector('[data-hotspot-title]').textContent = content.title;
    hotspotCard.querySelector('[data-hotspot-copy]').textContent = content.copy;

    if (!reducedMotion.matches && hotspotCard.animate) {
      hotspotCard.animate([
        { opacity: 0.45, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 240, easing: 'ease-out' });
    }
  });
});

const tiltArea = document.querySelector('[data-tilt]');
const tiltCard = document.querySelector('[data-tilt-card]');
const finePointer = window.matchMedia('(pointer: fine)');

if (finePointer.matches && !reducedMotion.matches) {
  tiltArea.addEventListener('pointermove', (event) => {
    const bounds = tiltArea.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    tiltCard.style.setProperty('--rotate-x', `${y * -3.5}deg`);
    tiltCard.style.setProperty('--rotate-y', `${x * 4.5}deg`);
  });

  tiltArea.addEventListener('pointerleave', () => {
    tiltCard.style.setProperty('--rotate-x', '0deg');
    tiltCard.style.setProperty('--rotate-y', '0deg');
  });
}

const tabs = Array.from(document.querySelectorAll('[role="tab"][data-step]'));
const panels = document.querySelectorAll('[data-panel]');

const activateTab = (selectedTab, moveFocus = false) => {
  tabs.forEach((tab) => {
    const isSelected = tab === selectedTab;
    tab.classList.toggle('is-active', isSelected);
    tab.setAttribute('aria-selected', String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
  });

  panels.forEach((panel) => {
    const isSelected = panel.dataset.panel === selectedTab.dataset.step;
    panel.hidden = !isSelected;
    panel.classList.toggle('is-active', isSelected);
  });

  if (moveFocus) selectedTab.focus();
};

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', (event) => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    }
  });
});

const faqItems = document.querySelectorAll('.faq-list details');
faqItems.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) otherItem.open = false;
    });
  });
});

const openDialog = () => {
  closeMenu();
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
  document.body.classList.add('dialog-open');
  window.setTimeout(() => quoteForm.querySelector('input').focus({ preventScroll: true }), 80);
};

const closeDialog = () => {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
  document.body.classList.remove('dialog-open');
};

document.querySelectorAll('[data-quote]').forEach((button) => button.addEventListener('click', openDialog));
document.querySelector('[data-dialog-close]').addEventListener('click', closeDialog);

dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  const isOutside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (isOutside) closeDialog();
});

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const message = [
    'Hi Gearo AI, I would like help with an industrial machinery requirement.',
    '',
    `Name: ${data.get('name')}`,
    `Company: ${data.get('company') || 'Not provided'}`,
    `Requirement: ${data.get('machine')}`,
    `Project details: ${data.get('details') || 'Not provided'}`
  ].join('\n');
  const link = document.createElement('a');
  link.href = `https://wa.me/919730694934?text=${encodeURIComponent(message)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  link.remove();
  closeDialog();
});

document.querySelectorAll('[data-year]').forEach((item) => {
  item.textContent = String(new Date().getFullYear());
});
