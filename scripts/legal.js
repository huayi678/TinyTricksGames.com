const contents = document.querySelector('.contents details');
const sections = Array.from(document.querySelectorAll('.document section'));
const links = Array.from(contents.querySelectorAll('a'));
const narrow = matchMedia('(max-width: 840px)');

function sizeContents() {
  contents.open = !narrow.matches;
}
sizeContents();
narrow.addEventListener('change', sizeContents);

contents.addEventListener('click', event => {
  if (narrow.matches && event.target.closest('a')) contents.open = false;
});

let active;
function markSection() {
  const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
  const position = window.innerHeight * .24;
  let index = 0;
  for (let i = 1; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top <= position) index = i;
  }
  // The final sections can share a viewport, especially on tall screens.
  if (end) {
    const target = sections.findIndex(section => '#' + section.id === location.hash);
    index = target >= index ? target : sections.length - 1;
  }
  if (active === links[index]) return;
  active?.removeAttribute('aria-current');
  active = links[index];
  active.setAttribute('aria-current', 'location');
}

markSection();
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('hashchange', markSection);
window.addEventListener('resize', markSection);
