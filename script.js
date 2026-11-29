(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const header = $('.header');
  const progress = $('.scroll-progress span');
  const menuButton = $('.menu-toggle');
  const mobileMenu = $('.mobile-menu');
  const form = $('#bookingForm');
  const dateInput = $('#date');

  // Branded intro: dismiss after assets are ready, with a hard stop for slow networks.
  const loader = $('.loader');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (loader && !reduceMotion) {
    let dismissed = false;
    let hardStop;
    const dismissLoader = () => {
      if (dismissed || !loader.isConnected) return;
      dismissed = true;
      window.clearTimeout(hardStop);
      loader.classList.add('is-done');
      window.setTimeout(() => loader.remove(), 850);
    };
    hardStop = window.setTimeout(dismissLoader, 4200);
    window.addEventListener('load', () => window.setTimeout(dismissLoader, 520), { once: true });
  } else if (loader) {
    loader.remove();
  }
  setTimeout(() => $('.hero')?.classList.add('is-ready'), 80);

  const updateScroll = () => {
    const top = window.scrollY;
    header?.classList.toggle('is-scrolled', top > 20);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (top / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, io) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    $$('.reveal').forEach(el => observer.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('is-visible'));

  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    mobileMenu?.classList.remove('is-open');
    mobileMenu?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  };
  menuButton?.addEventListener('click', () => {
    const opening = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(opening));
    mobileMenu?.classList.toggle('is-open', opening);
    mobileMenu?.setAttribute('aria-hidden', String(!opening));
    document.body.classList.toggle('menu-open', opening);
  });
  $$('.mobile-menu a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  // Set the earliest selectable date to the user's current local date.
  if (dateInput) {
    const local = new Date();
    const localDate = new Date(local.getTime() - local.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    dateInput.min = localDate;
  }

  // Route selectors and the main booking form create a pre-filled WhatsApp message.
  form?.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const values = Object.fromEntries(data.entries());
    const date = values.date ? new Date(`${values.date}T12:00:00`).toLocaleDateString('uk-UA', { day: '2-digit', month: 'long', year: 'numeric' }) : 'Не вказано';
    const message = [
      'Вітаю! Хочу замовити трансфер TO TRANS.',
      '',
      `Напрямок: ${values.direction}`,
      `Звідки: ${values.from}`,
      `Куди: ${values.to}`,
      `Дата: ${date}`,
      `Пасажири: ${values.passengers}`,
      `Формат: ${values.service}`,
      `Імʼя: ${values.name}`,
      `Телефон: ${values.phone}`,
      values.details ? `Додаткова інформація: ${values.details}` : '',
      '',
      'Будь ласка, повідомте про доступність та умови поїздки.'
    ].filter(Boolean).join('\n');
    const url = `https://wa.me/380681819199?text=${encodeURIComponent(message)}`;
    const opened = window.open(url, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = url;
  });

  // Slight image response to pointer movement on larger screens.
  const heroSection = $('.hero--immersive');
  const heroImage = $('.hero__image', heroSection || document);
  if (heroSection && heroImage && window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroSection.addEventListener('pointermove', event => {
      const rect = heroSection.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      heroImage.style.transform = `scale(1.035) translate(${x * -8}px, ${y * -6}px)`;
    });
    heroSection.addEventListener('pointerleave', () => { heroImage.style.transform = ''; });
  }

  // Keep only one FAQ item open at a time for a calmer reading flow.
  $$('.faq-list details').forEach(item => item.addEventListener('toggle', () => {
    if (item.open) $$('.faq-list details').filter(other => other !== item).forEach(other => { other.open = false; });
  }));

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
