document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  const header = document.querySelector('.header');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      nav.classList.toggle('active');
      header.classList.toggle('nav-open');
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        header.classList.remove('nav-open');
      });
    });
  }

  // Header Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
  
  // Initial check on load
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  }

  // Intersection Observer for Fade-in Animations
  const faders = document.querySelectorAll('.fade-in');
  const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const appearOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, appearOptions);

  faders.forEach(fader => {
    appearOnScroll.observe(fader);
  });

  // Reservation Form Validation (Only runs if the form exists)
  const reserveForm = document.getElementById('reserveForm');
  if (reserveForm) {
    reserveForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      let isValid = true;
      const date = document.getElementById('resDate');
      const time = document.getElementById('resTime');
      const select = document.getElementById('resGuests');
      const name = document.getElementById('resName');
      const phone = document.getElementById('resPhone');
      const email = document.getElementById('resEmail');

      const inputs = [
        { el: date, type: 'text' },
        { el: time, type: 'text' },
        { el: select, type: 'select' },
        { el: name, type: 'text' },
        { el: phone, type: 'text' },
        { el: email, type: 'email' }
      ];

      inputs.forEach(item => {
        const errEl = document.getElementById(item.el.id + 'Error');
        if (errEl) errEl.style.display = 'none';

        if (!item.el.value.trim()) {
          isValid = false;
          if (errEl) {
            errEl.style.display = 'block';
            errEl.textContent = '必須項目です。';
          }
        } else if (item.type === 'email' && !/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(item.el.value)) {
          isValid = false;
          if (errEl) {
            errEl.style.display = 'block';
            errEl.textContent = '正しいメールアドレス形式で入力してください。';
          }
        }
      });

      if (isValid) {
        // Show success message (Mock behavior)
        alert('ご予約リクエストを送信しました。店舗からの確認のご連絡をお待ちください。');
        reserveForm.reset();
      }
    });

    // Specific formatting for the telephone field
    const phoneInput = document.getElementById('resPhone');
    if (phoneInput) {
      phoneInput.addEventListener('input', function(e) {
        this.value = this.value.replace(/[^\d-]/g, '');
      });
    }
  }
});
