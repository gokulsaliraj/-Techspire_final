// ================================
// ✅ script.js
// Consolidated JS for:
// - Lucide icons
// - GSAP animations (contact, custom, space cards)
// - ScrollSmoother
// - Underline scroll effect
// - Scroll reveal
// - Navbar and mobile menu
// - Smooth scrolling with navbar reveal
// ================================

document.addEventListener('DOMContentLoaded', () => {

  // -----------------------------
  // 0️⃣ Smooth Liquid Scroll
  // -----------------------------
  if (typeof gsap !== 'undefined' && gsap.ScrollSmoother) {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2,
      effects: true,
      normalizeScroll: true,
      smoothTouch: 0.1
    });
  }

  // -----------------------------
  // 1️⃣ Initialize Lucide Icons
  // -----------------------------
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // -----------------------------
  // 2️⃣ GSAP Animations
  // -----------------------------
  if (typeof gsap !== 'undefined' && gsap.utils) {

    const animateCards = (selector) => {
      gsap.utils.toArray(selector).forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: i * 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }

    animateCards('.contact-card');
    animateCards('.custom-card');
    animateCards('.space-card');

  }

  // -----------------------------
  // 3️⃣ Scroll-Fill Underline Effect
  // -----------------------------
  const fillAmounts = new Map();
  document.querySelectorAll('.underline-container').forEach(container => fillAmounts.set(container, 0));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.dataset.inView = entry.isIntersecting ? "true" : "false";
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.underline-container').forEach(container => observer.observe(container));

  function updateUnderline() {
    document.querySelectorAll('.underline-container').forEach(container => {
      const underline = container.querySelector('.scroll-underline');
      if (!underline) return;

      let fill = fillAmounts.get(container) || 0;
      fill += container.dataset.inView === "true" ? 0.02 : -0.05;
      fill = Math.max(0, Math.min(1, fill));
      fillAmounts.set(container, fill);

      underline.style.transform = `scaleX(${fill})`;
    });

    requestAnimationFrame(updateUnderline);
  }
  requestAnimationFrame(updateUnderline);

  // -----------------------------
  // 4️⃣ Scroll Reveal for Elements
  // -----------------------------
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(reveal => revealObserver.observe(reveal));

  // -----------------------------
  // 5️⃣ Navbar Scroll and Mobile Menu
  // -----------------------------
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navbar = document.getElementById('navbar');
  let lastScroll = window.scrollY;
  let isOpen = false;

  if (menuBtn && mobileMenu && navbar) {
    menuBtn.addEventListener('click', () => {
      isOpen = !isOpen;
      menuBtn.classList.toggle('open', isOpen);
      mobileMenu.classList.toggle('scale-y-0', !isOpen);
      mobileMenu.classList.toggle('opacity-0', !isOpen);
      mobileMenu.classList.toggle('scale-y-100', isOpen);
      mobileMenu.classList.toggle('opacity-100', isOpen);
    });

    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll && currentScroll > 50) {
        navbar.classList.add('-translate-y-full', 'opacity-0');
        navbar.classList.remove('translate-y-0', 'opacity-100');

        if (isOpen) {
          isOpen = false;
          menuBtn.classList.remove('open');
          mobileMenu.classList.add('scale-y-0', 'opacity-0');
          mobileMenu.classList.remove('scale-y-100', 'opacity-100');
        }
      } else {
        navbar.classList.remove('-translate-y-full', 'opacity-0');
        navbar.classList.add('translate-y-0', 'opacity-100');
      }

      lastScroll = currentScroll;
    });
  }

  // -----------------------------
  // 6️⃣ Smooth Scroll with Navbar Reveal
  // -----------------------------
  function smoothScroll(targetSelector, duration = 1500) {
    const target = document.querySelector(targetSelector);
    if (!target) return;

    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t + b;
      t--;
      return -c / 2 * (t * (t - 2) - 1) + b;
    }

    // Force navbar to show when scrolling via nav link
    if (navbar) {
      navbar.classList.remove('-translate-y-full', 'opacity-0');
      navbar.classList.add('translate-y-0', 'opacity-100');
    }

    requestAnimationFrame(animation);
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = this.getAttribute('href');
      if (target.length > 1) {
        e.preventDefault();
        smoothScroll(target, 1500);
      }
    });
  });

});
