// script.js — interactive mobile menu, smooth scroll, scroll reveal, mock form handler
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const navList = document.querySelector('.nav-list');
  if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
      navList.classList.toggle('show');
      const expanded = navList.classList.contains('show');
      menuToggle.setAttribute('aria-expanded', expanded);
    });
  }

  // Active nav highlight & smooth scroll
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    let current = '';
    const scrollPos = window.scrollY + 150;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href')?.substring(1);
      if (href === current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);
  updateActiveNav();

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile menu if open
        if (navList && navList.classList.contains('show')) {
          navList.classList.remove('show');
          if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Scroll reveal animation (fade-up)
  const revealElements = document.querySelectorAll('.pub-item, .bio-card, .qual-card, .projects-col, .teaching-col, .contact-card-detail, .hero-content');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.5s ease';
    observer.observe(el);
  });

  // Mock form submission handler
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const message = document.getElementById('message')?.value.trim();
      if (!name || !email || !message) {
        if (formStatus) formStatus.innerText = '❌ Please fill all fields.';
        return;
      }
      if (!email.includes('@')) {
        if (formStatus) formStatus.innerText = '❌ Valid email required.';
        return;
      }
      // simulate API call
      if (formStatus) {
        formStatus.innerText = '📡 Sending message...';
        formStatus.style.color = '#6366F1';
      }
      setTimeout(() => {
        if (formStatus) {
          formStatus.innerText = '✅ Thank you! I will get back to you soon.';
          formStatus.style.color = '#10B981';
        }
        contactForm.reset();
        setTimeout(() => {
          if (formStatus) formStatus.innerText = '';
        }, 4000);
      }, 800);
    });
  }

  // additional micro: floating cards visibility fix for mobile
  const handleResize = () => {
    if (window.innerWidth <= 880) {
      document.querySelectorAll('.floating-card').forEach(card => card.style.display = 'none');
    } else {
      document.querySelectorAll('.floating-card').forEach(card => card.style.display = 'flex');
    }
  };
  handleResize();
  window.addEventListener('resize', handleResize);
});