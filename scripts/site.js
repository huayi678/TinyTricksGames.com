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

const intro = document.querySelector('#intro');
const video = intro.querySelector('video');
intro.addEventListener('close', () => {
  video.pause();
  video.currentTime = 0;
});

document.querySelectorAll('[data-open]').forEach(button => {
  const dialog = document.getElementById(button.dataset.open);
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    dialog.showModal();
    // The native controls remain available if the browser blocks playback.
    if (dialog === intro) video.play().catch(() => {});
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dismiss').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});

const email = document.querySelector('#email');
const notice = document.querySelector('.notice');
let clearNotice;
document.querySelector('.copy').addEventListener('click', async () => {
  let copied = false;
  try {
    await navigator.clipboard.writeText(email.textContent);
    copied = true;
  } catch {
    // Local file previews and some embedded browsers restrict the clipboard.
    const selection = window.getSelection();
    selection.selectAllChildren(email);
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    if (copied) selection.removeAllRanges();
  }
  notice.textContent = copied ? 'Email address copied!' : 'Address selected. Use Copy to save it.';
  clearTimeout(clearNotice);
  clearNotice = setTimeout(() => { notice.textContent = ''; }, 3500);
});
