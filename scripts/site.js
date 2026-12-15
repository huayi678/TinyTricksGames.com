const intro = document.querySelector('#intro');
const video = intro.querySelector('video');
intro.addEventListener('close', () => {
  video.pause();
  video.currentTime = 0;
});

document.querySelectorAll('[data-open="intro"]').forEach(button => {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    intro.showModal();
    // The native controls remain available if the browser blocks playback.
    video.play().catch(() => {});
  });
});

intro.querySelector('.dismiss').addEventListener('click', () => intro.close());
intro.addEventListener('click', event => {
  if (event.target === intro) intro.close();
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
