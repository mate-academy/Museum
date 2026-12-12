'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.gallery__track');
  const slides = document.querySelectorAll('.gallery__slide');
  const dots = document.querySelectorAll('.gallery__dot');

  if (!track || !slides.length || !dots.length) {
    return;
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      const slideWidth = slides[0].offsetWidth + 16;

      track.scrollTo({
        left: slideWidth * index,
        behavior: 'smooth',
      });
    });
  });

  track.addEventListener('scroll', () => {
    const slideWidth = slides[0].offsetWidth + 16;
    const activeIndex = Math.round(track.scrollLeft / slideWidth);

    dots.forEach((dot, index) => {
      dot.classList.toggle('gallery__dot--active', index === activeIndex);
    });
  });
});

const forms = document.querySelectorAll('form');

forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    form.reset();

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
});
