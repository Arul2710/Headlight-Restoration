// ===== Main JavaScript =====
document.addEventListener('DOMContentLoaded', function () {


  // ===== Scroll Reveal Animations =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== Counter Animation =====
  const counters = document.querySelectorAll('.counter');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetValue = parseInt(target.getAttribute('data-target'));
        const duration = 2000;
        const step = Math.max(1, Math.floor(targetValue / 60));
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current >= targetValue) {
            current = targetValue;
            target.textContent = current + (target.getAttribute('data-suffix') || '');
            return;
          }
          target.textContent = current + (target.getAttribute('data-suffix') || '');
          requestAnimationFrame(updateCounter);
        };

        updateCounter();
        counterObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ===== Pricing Toggle (Monthly/Yearly) =====
  const pricingToggle = document.getElementById('pricingToggle');
  const monthlyPrices = document.querySelectorAll('.monthly-price');
  const yearlyPrices = document.querySelectorAll('.yearly-price');
  const toggleLabels = document.querySelectorAll('.toggle-label');

  if (pricingToggle) {
    pricingToggle.addEventListener('change', function () {
      const isYearly = this.checked;
      monthlyPrices.forEach(el => el.classList.toggle('hidden', isYearly));
      yearlyPrices.forEach(el => el.classList.toggle('hidden', !isYearly));
      if (toggleLabels.length === 2) {
        toggleLabels[0].classList.toggle('text-amber-500', !isYearly);
        toggleLabels[0].classList.toggle('text-gray-500', isYearly);
        toggleLabels[1].classList.toggle('text-amber-500', isYearly);
        toggleLabels[1].classList.toggle('text-gray-500', !isYearly);
      }
    });
  }

  // ===== Testimonial Slider =====
  const testimonialTrack = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const dots = document.querySelectorAll('.testimonial-dot');

  if (testimonialTrack) {
    let currentSlide = 0;
    const slides = testimonialTrack.children;
    const totalSlides = slides.length;

    const updateSlider = () => {
      const isRtl = document.body.classList.contains('rtl');
      const multiplier = isRtl ? 1 : -1;
      testimonialTrack.style.transform = `translateX(${multiplier * currentSlide * 100}%)`;
      dots.forEach((dot, index) => {
        dot.classList.toggle('bg-amber-500', index === currentSlide);
        dot.classList.toggle('bg-gray-300', index !== currentSlide);
        dot.classList.toggle('dark:bg-gray-600', index !== currentSlide);
      });
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentSlide = index;
        updateSlider();
      });
    });

    // Auto slide
    setInterval(() => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateSlider();
    }, 5000);

    // Update positioning on LTR/RTL switch
    document.addEventListener('rtl-change', () => {
      updateSlider();
    });
  }

  // ===== Before/After Slider (Image Comparison) =====
  const comparisonSliders = document.querySelectorAll('.comparison-slider');

  comparisonSliders.forEach(slider => {
    const handle = slider.querySelector('.slider-handle');
    const afterImg = slider.querySelector('.img-after');

    if (handle && afterImg) {
      let isDragging = false;

      const startDrag = (e) => {
        isDragging = true;
        if (e.type === 'mousedown') {
          e.preventDefault();
        }
        updatePosition(e);
      };

      const updatePosition = (e) => {
        if (!isDragging) return;
        
        let clientX = 0;
        if (e.type.startsWith('touch')) {
          if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
          } else if (e.changedTouches && e.changedTouches.length > 0) {
            clientX = e.changedTouches[0].clientX;
          } else {
            return;
          }
        } else {
          clientX = e.clientX;
        }

        const rect = slider.getBoundingClientRect();
        const isRtl = document.body.classList.contains('rtl');
        let x = clientX - rect.left;
        x = Math.max(0, Math.min(x, rect.width));
        const percent = (x / rect.width) * 100;
        
        if (isRtl) {
          afterImg.style.clipPath = `inset(0 0 0 ${percent}%)`;
        } else {
          afterImg.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
        }
        handle.style.left = `${percent}%`;
      };

      const stopDrag = () => {
        isDragging = false;
      };

      handle.addEventListener('mousedown', startDrag);
      handle.addEventListener('touchstart', startDrag, { passive: false });
      
      slider.addEventListener('mousedown', startDrag);
      slider.addEventListener('touchstart', startDrag, { passive: false });

      window.addEventListener('mousemove', (e) => {
        if (isDragging) updatePosition(e);
      });
      window.addEventListener('touchmove', (e) => {
        if (isDragging) {
          if (e.cancelable) e.preventDefault();
          updatePosition(e);
        }
      }, { passive: false });

      window.addEventListener('mouseup', stopDrag);
      window.addEventListener('touchend', stopDrag);
      window.addEventListener('touchcancel', stopDrag);

      document.addEventListener('rtl-change', (e) => {
        const isRtl = e.detail.isRtl;
        if (isRtl) {
          afterImg.style.clipPath = 'inset(0 0 0 50%)';
        } else {
          afterImg.style.clipPath = 'inset(0 50% 0 0)';
        }
        handle.style.left = '50%';
      });
    }
  });

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // ===== Combined High-Performance Scroll Handling (Navbar + Parallax) =====
  const navbar = document.querySelector('.nav-glass');
  const heroSections = document.querySelectorAll('.hero-parallax');
  let ticking = false;

  const onScroll = () => {
    const scrollY = window.pageYOffset;

    // 1. Navbar style update
    if (navbar) {
      if (scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
      } else {
        navbar.style.boxShadow = 'none';
      }
    }

    // 2. Parallax update
    heroSections.forEach(hero => {
      const bg = hero.querySelector('.hero-bg');
      if (bg) {
        const rect = hero.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          bg.style.transform = `translateY(${scrollY * 0.3}px) scale(1.1)`;
        }
      }
    });
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ===== Contact Form =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '✓ Message Sent!';
      btn.classList.add('!bg-green-500');
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.remove('!bg-green-500');
        this.reset();
      }, 3000);
    });
  }

  // ===== Login Form =====
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button[type="submit"]');
      btn.innerHTML = '<svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Logging in...';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '✓ Welcome Back!';
        btn.classList.add('!bg-green-500');
        setTimeout(() => {
          btn.innerHTML = 'Login';
          btn.classList.remove('!bg-green-500');
          btn.disabled = false;
        }, 2000);
      }, 1500);
    });
  }

  // ===== Signup Form =====
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const password = document.getElementById('signupPassword');
      const confirm = document.getElementById('signupConfirm');

      if (password && confirm && password.value !== confirm.value) {
        alert('Passwords do not match!');
        return;
      }

      const terms = document.getElementById('termsCheckbox');
      if (terms && !terms.checked) {
        alert('Please agree to the Terms & Conditions');
        return;
      }

      const btn = this.querySelector('button[type="submit"]');
      btn.innerHTML = '<svg class="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Creating Account...';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '✓ Account Created!';
        btn.classList.add('!bg-green-500');
        setTimeout(() => {
          btn.innerHTML = 'Create Account';
          btn.classList.remove('!bg-green-500');
          btn.disabled = false;
        }, 2000);
      }, 1500);
    });
  }

  // ===== Newsletter Form =====
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('button[type="submit"]');
      const input = this.querySelector('input[type="email"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '✓ Subscribed!';
      btn.classList.add('!bg-green-500');
      input.value = '';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.remove('!bg-green-500');
      }, 3000);
    });
  }

  // ===== FAQ Accordion =====
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const arrow = item.querySelector('.faq-arrow');

    if (question && answer) {
      question.addEventListener('click', () => {
        const isOpen = !answer.classList.contains('hidden');
        // Close all
        faqItems.forEach(other => {
          other.querySelector('.faq-answer')?.classList.add('hidden');
          other.querySelector('.faq-arrow')?.classList.remove('rotate-180');
        });
        // Open current if it was closed
        if (!isOpen) {
          answer.classList.remove('hidden');
          if (arrow) arrow.classList.add('rotate-180');
        }
      });
    }
  });

  // Combined scroll handler is active, old parallax listener removed.
});
