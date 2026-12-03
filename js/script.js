/* ==========================================================================
   Shreenidhi E — Portfolio Interactions & Accessibility Script
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js-enabled');

  /* ------------------------------------------------------------------------
     1. Dynamic Current Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Dark / Light)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      const nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      themeToggle.setAttribute('aria-label', nextLabel);
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#0b1220' : '#f4f7fb');
    }
  }

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors in restricted contexts
    }
    return 'dark';
  }

  applyTheme(getSavedTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (_) {
        // Ignore storage errors
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !isOpen;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isCurrentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isCurrentlyOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      const target = event.target;
      if (
        menuToggle.getAttribute('aria-expanded') === 'true' &&
        target instanceof Node &&
        !mobileNav.contains(target) &&
        !menuToggle.contains(target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Navigation State (Scroll Spy) & Header / Back-to-Top Controls
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const allNavLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));

  function setActiveNav(sectionId) {
    allNavLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 12);
    }

    if (backToTopBtn) {
      backToTopBtn.hidden = scrollY < 360;
    }

    if (sections.length > 0) {
      const headerOffset = (siteHeader ? siteHeader.offsetHeight : 70) + 48;
      const nearBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setActiveNav(sections[sections.length - 1].id);
        return;
      }

      let currentId = sections[0].id;
      for (const section of sections) {
        if (section.offsetTop - headerOffset <= scrollY) {
          currentId = section.id;
        }
      }
      setActiveNav(currentId);
    }
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. Copy Email Helper
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailAddress = 'eshreenidhi19@gmail.com';

  if (copyEmailBtn) {
    let resetTimer = null;
    copyEmailBtn.addEventListener('click', async () => {
      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(emailAddress);
          copied = true;
        } catch (_) {
          copied = false;
        }
      }

      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = emailAddress;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      copyEmailBtn.textContent = copied ? 'Copied' : 'Unavailable';
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact Form Client-Side Validation
     ------------------------------------------------------------------------ */
  const bannerCtaBtn = document.getElementById('banner-cta-btn');
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');

  if (bannerCtaBtn && nameInput) {
    bannerCtaBtn.addEventListener('click', (event) => {
      event.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      nameInput.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      nameInput.focus({ preventScroll: true });
    });
  }
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const formStatus = document.getElementById('form-status');

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorEl, message) {
    if (!input || !errorEl) return;
    errorEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function validateName() {
    const value = nameInput ? nameInput.value.trim() : '';
    if (!value) {
      setFieldError(nameInput, nameError, 'Please enter your name.');
      return false;
    }
    if (value.length < 2) {
      setFieldError(nameInput, nameError, 'Name must be at least 2 characters.');
      return false;
    }
    setFieldError(nameInput, nameError, '');
    return true;
  }

  function validateEmail() {
    const value = emailInput ? emailInput.value.trim() : '';
    if (!value) {
      setFieldError(emailInput, emailError, 'Please enter your email address.');
      return false;
    }
    if (!EMAIL_REGEX.test(value)) {
      setFieldError(emailInput, emailError, 'Please enter a valid email address.');
      return false;
    }
    setFieldError(emailInput, emailError, '');
    return true;
  }

  function validateMessage() {
    const value = messageInput ? messageInput.value.trim() : '';
    if (!value) {
      setFieldError(messageInput, messageError, 'Please enter a message.');
      return false;
    }
    if (value.length < 10) {
      setFieldError(messageInput, messageError, 'Message must be at least 10 characters.');
      return false;
    }
    setFieldError(messageInput, messageError, '');
    return true;
  }

  if (contactForm && nameInput && emailInput && messageInput && formStatus) {
    nameInput.addEventListener('input', () => {
      if (nameInput.getAttribute('aria-invalid') === 'true') validateName();
    });
    emailInput.addEventListener('input', () => {
      if (emailInput.getAttribute('aria-invalid') === 'true') validateEmail();
    });
    messageInput.addEventListener('input', () => {
      if (messageInput.getAttribute('aria-invalid') === 'true') validateMessage();
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        formStatus.hidden = true;
        formStatus.className = 'form-status';
        formStatus.textContent = '';
        if (!isNameValid) nameInput.focus();
        else if (!isEmailValid) emailInput.focus();
        else messageInput.focus();
        return;
      }

      const senderName = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const senderMessage = messageInput.value.trim();

      const mailtoSubject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${senderMessage}`
      );
      const mailtoHref = `mailto:${emailAddress}?subject=${mailtoSubject}&body=${mailtoBody}`;

      formStatus.textContent = '';
      formStatus.className = 'form-status is-success';

      const statusText = document.createElement('p');
      statusText.textContent = `Thank you, ${senderName}! Your message passed validation. Because this static site does not use a backend mail server, click below to send it directly via your email client.`;

      const mailtoLink = document.createElement('a');
      mailtoLink.href = mailtoHref;
      mailtoLink.className = 'form-status-link';
      mailtoLink.textContent = `Open draft to ${emailAddress}`;

      formStatus.appendChild(statusText);
      formStatus.appendChild(mailtoLink);
      formStatus.hidden = false;

      contactForm.reset();
    });
  }
})();
