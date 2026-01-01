const container = document.querySelector('.testimonial-container');
const nextBtn = document.querySelector('.testimonial-arrow.right');
const prevBtn = document.querySelector('.testimonial-arrow.left');

const card = container.querySelector('.testimonial-card');
const cardWidth = card.offsetWidth + 30; // width + gap

nextBtn.addEventListener('click', () => {
  container.scrollBy({ left: cardWidth, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
  container.scrollBy({ left: -cardWidth, behavior: 'smooth' });
});

