// Keep the same relative links working in an unzipped, offline preview.
if (location.protocol === 'file:') {
  document.querySelectorAll('a[href$="/"]').forEach(link => {
    if (link.protocol === 'file:') link.href += 'index.html';
  });
}

const menu = document.querySelector('.menu');
const navigation = document.querySelector('.navigation');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menu.addEventListener('click', event => {
  const opening = menu.getAttribute('aria-expanded') !== 'true';
  setMenu(opening);
  if (opening && event.detail === 0) navigation.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && !navigation.contains(event.target)) setMenu(false);
});
matchMedia('(max-width: 700px)').addEventListener('change', () => setMenu(false));
