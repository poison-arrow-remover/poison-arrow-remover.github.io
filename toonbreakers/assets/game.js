const viewer = document.querySelector('dialog');
const media = viewer.querySelector('.media');
const heading = viewer.querySelector('strong');
let opener;
document.addEventListener('click', event => {
  const link = event.target.closest('a[data-film], a[data-photo]');
  if (!link || !viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  opener = link;
  const isFilm = link.hasAttribute('data-film');
  const item = document.createElement(isFilm ? 'video' : 'img');
  if (isFilm) {
    item.controls = true;
    item.playsInline = true;
    item.autoplay = true;
    heading.textContent = link.getAttribute('aria-label') || (document.documentElement.lang === 'ko' ? '플레이 영상' : 'Gameplay trailer');
  } else {
    item.alt = link.dataset.photo;
    heading.textContent = item.alt;
  }
  item.src = link.href;
  media.replaceChildren(item);
  viewer.showModal();
});
viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const box = viewer.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close();
});
viewer.addEventListener('close', () => {
  const film = media.querySelector('video');
  if (film) {
    film.pause();
    film.removeAttribute('src');
    film.load();
  }
  media.replaceChildren();
  opener?.focus({preventScroll:true});
});
