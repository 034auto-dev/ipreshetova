/* ============================================================
   ИП Решетова Юлия Сергеевна — скрипты сайта
   ============================================================ */

(() => {
  'use strict';

  /* ---------- Мобильное меню ---------- */
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });

    // Закрытие меню при клике на ссылку
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
      });
    });
  }

  /* --------- Год в подвале -------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* --------- Эффект шапки при прокрутке -------- */
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;

  const updateHeader = () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScrollY = currentScrollY;
  };

  if (header) {
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  /* --------- Подсветка текущего раздела в навигации -------- */
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  const observerOptions = { root: null, rootMargin: '-100px 0% -60% 0%', threshold: 0 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isMatch);
          if (isMatch) {
            link.style.color = 'var(--color-accent)';
          }
        });
      }
    });
  }, observerOptions);

  document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));

  /* --------- Плавный скROLL к якорям -------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (href.length <= 1) return;
      const target = document.querySelector(href);
      if (target) {
        event.preventDefault();
        const headerOffset = header ? header.offsetHeight : 0;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset - 16;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    });
  });

  /* --------- Форма заявки -------- */
  const form = document.getElementById('requestForm');
  const statusEl = document.getElementById('formStatus');

  const showStatus = (message, type = 'info') => {
    if (!statusEl) return;
    statusEl.textContent = message;
    statusEl.style.color = type === 'error' ? '#b3261e' : '';
  };

  const validateForm = (formElement) => {
    const requiredInputs = formElement.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    requiredInputs.forEach((input) => {
      if (!input.value.trim()) {
        isValid = false;
        input.classList.add('input-error');
        input.addEventListener('input', () => input.classList.remove('input-error'), { once: true });
      } else {
        input.classList.remove('input-error');
      }
    });
    return isValid;
  };

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!validateForm(form)) {
        showStatus('Пожалуйста, заполните обязательные поля.', 'error');
        return;
      }

      const data = new FormData(form);
      const fields = [
        ['Откуда', data.get('from')],
        ['Куда', data.get('to')],
        ['Вес груза', data.get('weight') || 'Не указан'],
        ['Тип груза', data.get('cargo') || 'Не указан'],
        ['Контакт', data.get('contact')],
        ['Комментарий', data.get('comment') || 'Нет']
      ];
      const body = fields.map(([label, value]) => `${label}: ${value}`).join('\n');
      const subject = encodeURIComponent('Заявка на автомобильную перевозку');
      const mailBody = encodeURIComponent(body);

      showStatus('Открываем почтовое приложение. Проверьте письмо и нажмите «Отправить».');

      window.location.href = `mailto:autotreid34@mail.ru?subject=${subject}&body=${mailBody}`;
    });
  }

  /* --------- FAQ аккордеон (доступность) -------- */
  document.querySelectorAll('details.faq-item summary').forEach((summary) => {
    summary.addEventListener('click', (event) => {
      const details = summary.parentElement;
      const isOpen = details.open;
      // Закрываем соседние открытые аккордеоны
      details.parentElement.querySelectorAll('details.faq-item[open]').forEach((other) => {
        if (other !== details) other.removeAttribute('open');
      });
    });
  });
})();
