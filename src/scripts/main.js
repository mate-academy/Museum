'use strict';

const menu = document.querySelector('.menu');
const toggle = document.querySelector('.header__toggle');
const viewer = document.querySelector('.viewer');
const preview = document.createElement('img');

preview.className = 'viewer__image';
viewer.append(preview);

toggle.addEventListener('click', () => {
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
});

menu.addEventListener('close', () => {
  toggle.setAttribute('aria-expanded', 'false');
});

for (const dialog of [menu, viewer]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target.closest('button, a')) {
      dialog.close();
    }
  });
}

for (const artwork of document.querySelectorAll('.artwork')) {
  artwork.addEventListener('click', () => {
    const image = artwork.querySelector('img');

    preview.src = image.src;
    preview.alt = image.alt;
    viewer.showModal();
  });
}

const track = document.querySelector('.gallery__track');
const dots = document.querySelectorAll('.gallery__dot');

function slideWidth() {
  const gap = parseFloat(window.getComputedStyle(track).columnGap);

  return track.firstElementChild.offsetWidth + gap;
}

function updateDots() {
  const activeIndex = Math.round(track.scrollLeft / slideWidth());

  dots.forEach((dot, index) => {
    if (index === activeIndex) {
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.removeAttribute('aria-current');
    }
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    track.scrollTo({ left: index * slideWidth() });
  });
});

track.addEventListener('keydown', (event) => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
    return;
  }

  event.preventDefault();

  const slides = [...track.children].filter((slide) => slide.offsetWidth);
  const direction = event.key === 'ArrowRight' ? 1 : -1;

  slides[slides.indexOf(event.target) + direction]?.focus();
});

track.addEventListener('scroll', updateDots);
window.addEventListener('resize', updateDots);

document
  .querySelector('.subscribe__form')
  .addEventListener('submit', (event) => {
    event.preventDefault();
    event.currentTarget.reset();

    const { pathname, search } = window.location;

    window.history.replaceState(null, '', pathname + search);
    window.scrollTo({ top: 0 });
  });
