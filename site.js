'use strict';
const dialog = document.querySelector('.photo-dialog');
const close = dialog.querySelector('[data-close]');
const photo = dialog.querySelector('img');
const caption = dialog.querySelector('p');
document.querySelectorAll('[data-photo]').forEach(link => link.addEventListener('click', event => {
  if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  photo.src = link.href;
  photo.alt = link.querySelector('img').alt;
  caption.textContent = link.getAttribute('aria-label');
  dialog.showModal();
}));
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => photo.removeAttribute('src'));
