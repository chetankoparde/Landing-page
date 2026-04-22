const revealNodes = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.15 }
);

revealNodes.forEach((node) => observer.observe(node));

const heroHeadline = document.querySelector('.reveal-words');
if (heroHeadline) {
  const words = heroHeadline.textContent.trim().split(/\s+/);
  heroHeadline.textContent = '';

  words.forEach((word, idx) => {
    const span = document.createElement('span');
    span.style.animationDelay = `${idx * 40}ms`;
    span.textContent = `${word} `;
    heroHeadline.appendChild(span);
  });
}

const form = document.getElementById('leadForm');
const formMessage = document.getElementById('formMessage');

if (form && formMessage) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      formMessage.textContent = 'Please complete required fields.';
      return;
    }

    formMessage.textContent = 'Got it. Tejeswar will WhatsApp you within 24 hours.';
    form.reset();
  });
}
