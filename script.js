// Mobile menu toggle
const menuBtn = document.querySelector('.mobile-menu-btn');
const nav = document.querySelector('.nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open');
  menuBtn.classList.toggle('active');
});

// Close mobile menu on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.classList.remove('active');
  });
});

// Portfolio filtering
const filterLinks = document.querySelectorAll('.nav-link[data-filter]');
const allCards = document.querySelectorAll('.project-card');

filterLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    // Update active state
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    const filter = link.dataset.filter;

    allCards.forEach(card => {
      const category = card.dataset.category;
      if (!category || category === filter) {
        card.style.display = '';
        card.style.opacity = '1';
      } else {
        card.style.opacity = '0';
        setTimeout(() => {
          card.style.display = 'none';
        }, 200);
      }
    });
  });
});

// "Our Work" link shows all
const ourWorkLink = document.querySelector('.nav-link:not([data-filter])');
if (ourWorkLink) {
  ourWorkLink.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    ourWorkLink.classList.add('active');
    allCards.forEach(card => {
      card.style.display = '';
      card.style.opacity = '1';
    });
  });
}

// Scroll-based header shadow
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
  } else {
    header.style.boxShadow = 'none';
  }
});

// Intersection Observer for fade-in animation
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Animate cards on scroll
document.querySelectorAll('.project-card, .testimonial-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.03}s, transform 0.5s ease ${i * 0.03}s`;
  observer.observe(el);
});
