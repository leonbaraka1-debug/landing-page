// Interactive smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Simple Interactive Alert for CTA Button
const ctaBtn = document.getElementById('cta-btn');
ctaBtn.addEventListener('click', () => {
  alert('Thank you for reaching out! In a complete project, this button opens a modal or form.');
});