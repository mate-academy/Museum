'use strict';

const form = document.querySelector('.subscription__form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  form.reset();

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});
