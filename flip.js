const card = document.querySelector('.flip');

card.addEventListener('click', () => {
  const flipped = card.getAttribute('aria-pressed') === 'true';
  card.setAttribute('aria-pressed', String(!flipped));
});
