
import '../styles/main.scss';

const menuButton = document.querySelector('.header__menu-button');
const closeButton = document.querySelector('.navigation__close');
const navigation = document.querySelector('.navigation');
const navigationLinks = document.querySelectorAll('.navigation__link');

function openMenu() {
  navigation.classList.add('is-open');
  navigation.setAttribute('aria-hidden', 'false');
  menuButton.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');

  closeButton.focus();
}

function closeMenu() {
  navigation.classList.remove('is-open');
  navigation.setAttribute('aria-hidden', 'true');
  menuButton.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');

  menuButton.focus();
}

menuButton.addEventListener('click', openMenu);

closeButton.addEventListener('click', closeMenu);

navigationLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

navigation.addEventListener('click', (event) => {
  if (event.target === navigation) {
    closeMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (
    event.key === 'Escape'
    && navigation.classList.contains('is-open')
  ) {
    closeMenu();
  }
});

const subscriptionForm = document.querySelector('.subscription__form');

subscriptionForm.addEventListener('submit', (event) => {
  event.preventDefault();
  subscriptionForm.reset();

  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

// Кнопка повернення нагору
const backToTopButton = document.querySelector('.back-to-top');

function updateBackToTopButton() {
  const isMobile = window.matchMedia('(max-width: 640px)').matches;
  const shouldShow = isMobile && window.scrollY > 300;

  backToTopButton.classList.toggle('is-visible', shouldShow);
  backToTopButton.setAttribute('aria-hidden', String(!shouldShow));
}

window.addEventListener('scroll', updateBackToTopButton, {
  passive: true,
});

window.addEventListener('resize', updateBackToTopButton);

backToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  });
});

updateBackToTopButton();
