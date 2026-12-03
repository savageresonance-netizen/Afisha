const gallery = document.querySelector('#photo-gallery');
const counter = document.querySelector('#photo-count');
const previousButton = document.querySelector('#prev');
const nextButton = document.querySelector('#next');
const cards = [];
let currentPhoto = 0;

const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { root: gallery, threshold: 0.1 }) : null;

photos.forEach((photo, index) => {
  const card = document.createElement('figure');
  card.className = 'photo-card';
  const img = document.createElement('img');
  img.src = photo.src;
  img.alt = photo.alt || `Фотография студии ${index + 1}`;
  img.loading = 'lazy';
  card.append(img);
  gallery.append(card);
  cards.push(card);
  if (observer) observer.observe(card);
  else card.classList.add('is-visible');
});

function updateCounter() {
  if (!cards.length) {
    counter.textContent = '0 / 0';
    previousButton.disabled = true;
    nextButton.disabled = true;
    return;
  }
  const left = gallery.getBoundingClientRect().left;
  let closestDistance = Infinity;
  cards.forEach((card, index) => {
    const distance = Math.abs(card.getBoundingClientRect().left - left);
    if (distance < closestDistance) {
      closestDistance = distance;
      currentPhoto = index;
    }
  });
  counter.textContent = `${currentPhoto + 1} / ${cards.length}`;
  previousButton.disabled = currentPhoto === 0;
  nextButton.disabled = currentPhoto === cards.length - 1;
}

function movePhoto(direction) {
  const target = cards[Math.max(0, Math.min(cards.length - 1, currentPhoto + direction))];
  if (!target) return;
  const offset = target.getBoundingClientRect().left - gallery.getBoundingClientRect().left;
  gallery.scrollTo({ left: gallery.scrollLeft + offset, behavior: 'smooth' });
}

previousButton.addEventListener('click', () => movePhoto(-1));
nextButton.addEventListener('click', () => movePhoto(1));
gallery.addEventListener('scroll', updateCounter, { passive: true });
gallery.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
if (!cards.length) gallery.textContent = 'Фотографии скоро появятся';
updateCounter();
