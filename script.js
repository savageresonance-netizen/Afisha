const gallery = document.querySelector('#photo-gallery');
const counter = document.querySelector('#photo-count');
const previousButton = document.querySelector('#prev');
const nextButton = document.querySelector('#next');
let currentPhoto = 0;

function showPhoto() {
  gallery.replaceChildren();
  counter.textContent = photos.length ? `${currentPhoto + 1} / ${photos.length}` : '0 / 0';
  previousButton.disabled = photos.length < 2;
  nextButton.disabled = photos.length < 2;

  if (!photos.length) {
    const message = document.createElement('p');
    message.textContent = 'Фотографии скоро появятся';
    gallery.append(message);
    return;
  }

  for (let offset = -2; offset <= 2; offset++) {
    if (Math.abs(offset) > Math.floor(photos.length / 2)) continue;
    if (photos.length % 2 === 0 && offset === photos.length / 2) continue;
    const index = (currentPhoto + offset + photos.length) % photos.length;
    const photo = photos[index];
    const card = document.createElement('figure');
    card.className = `photo-card photo-position-${offset + 2}`;
    const img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.alt || `Фотография студии ${index + 1}`;
    card.append(img);
    if (offset !== 0) {
      card.setAttribute('aria-hidden', 'true');
      card.addEventListener('click', () => {
        currentPhoto = index;
        showPhoto();
      });
    }
    gallery.append(card);
  }
}

function movePhoto(direction) {
  if (!photos.length) return;
  currentPhoto = (currentPhoto + direction + photos.length) % photos.length;
  showPhoto();
}

previousButton.addEventListener('click', () => movePhoto(-1));
nextButton.addEventListener('click', () => movePhoto(1));
gallery.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
showPhoto();
