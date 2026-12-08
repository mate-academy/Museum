'use strict';

const menu = document.querySelector('.menu');
const burger = document.querySelector('.header__burger');

function toggleMenu(isOpen) {
  menu.classList.toggle('menu--open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
  document.body.classList.toggle('page--locked', isOpen);
}

burger.addEventListener('click', () => toggleMenu(true));

menu.addEventListener('click', (e) => {
  // the backdrop, the close button and links all close the menu
  if (e.target === menu || e.target.closest('a, button')) {
    toggleMenu(false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    toggleMenu(false);
  }
});

const form = document.querySelector('.subscribe__form');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.reset();
  window.scrollTo({ top: 0 });
});

const list = document.querySelector('.gallery__list');
const dots = document.querySelector('.gallery__dots');
const slides = [...list.children];

const buttons = slides.map((slide, index) => {
  const dot = document.createElement('button');

  dot.type = 'button';
  dot.className = 'gallery__dot';
  dot.setAttribute('aria-label', `Слайд ${index + 1}`);

  dot.addEventListener('click', () => {
    list.scrollTo({ left: slide.offsetLeft - slides[0].offsetLeft });
  });

  dots.append(dot);

  return dot;
});

function updateDots() {
  const step = slides[1].offsetLeft - slides[0].offsetLeft;
  const isEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
  const current = isEnd
    ? slides.length - 1
    : Math.round(list.scrollLeft / step);

  buttons.forEach((dot, index) => {
    dot.classList.toggle('gallery__dot--active', index === current);
  });
}

list.addEventListener('scroll', updateDots, { passive: true });
updateDots();
