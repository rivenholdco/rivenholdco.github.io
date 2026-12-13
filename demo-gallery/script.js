// Filtering
const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.item');

filters.forEach(btn => {
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    items.forEach(item => {
      item.classList.toggle('hidden', f !== 'all' && item.dataset.category !== f);
    });
  });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.getElementById('lightbox-close');
const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

let visibleItems = [];
let currentIndex = 0;

function openLightbox(index) {
  visibleItems = Array.from(items).filter(i => !i.classList.contains('hidden'));
  currentIndex = index;
  render();
  lightbox.hidden = false;
}

function render() {
  const item = visibleItems[currentIndex];
  const img = item.querySelector('img');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = item.querySelector('figcaption').textContent;
}

items.forEach(item => {
  item.addEventListener('click', () => {
    visibleItems = Array.from(items).filter(i => !i.classList.contains('hidden'));
    openLightbox(visibleItems.indexOf(item));
  });
});

function closeLightbox() { lightbox.hidden = true; }
function showNext() { currentIndex = (currentIndex + 1) % visibleItems.length; render(); }
function showPrev() { currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length; render(); }

closeBtn.addEventListener('click', closeLightbox);
nextBtn.addEventListener('click', showNext);
prevBtn.addEventListener('click', showPrev);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') showNext();
  if (e.key === 'ArrowLeft') showPrev();
});

// Swipe support
let touchStartX = 0;
lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; });
lightbox.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) < 40) return;
  dx < 0 ? showNext() : showPrev();
});

// Inquiry form (no backend)
const form = document.getElementById('inquiry-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', e => {
  e.preventDefault();
  success.hidden = false;
  form.reset();
  success.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
