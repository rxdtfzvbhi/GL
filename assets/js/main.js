// Smooth scrolling handled by CSS scroll-behavior;  
// kleines Skript für mobile Nav und Fade-In-Effekte

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  toggle?.addEventListener('click', () => {
    links.classList.toggle('show');
  });

  // Fade-in beim Scrollen
  const observers = document.querySelectorAll('.fade-in');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  observers.forEach(el => io.observe(el));

  // Gallery Modal
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const modalClose = document.querySelector('.modal-close');
  const galleryImages = document.querySelectorAll('.gallery-item img');

  galleryImages.forEach(img => {
    img.addEventListener('click', (e) => {
      modal.classList.add('active');
      modalImage.src = e.target.src;
      modalImage.alt = e.target.alt;
    });
  });

  modalClose?.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});