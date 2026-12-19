const menu = document.querySelector('nav details');
const narrow = matchMedia('(max-width: 950px)');
function resizeMenu() {
  menu.open = !narrow.matches;
}
resizeMenu();
narrow.addEventListener('change', resizeMenu);
menu.addEventListener('click', event => {
  if (narrow.matches && event.target.closest('a')) menu.open = false;
});

const posts = [...document.querySelectorAll('article')];
const links = posts.map(post => document.querySelector('.index a[href="#' + post.id + '"]'));
let active;
function updateIndex() {
  const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  const current = end ? links.at(-1) : links[posts.findLastIndex(post =>
    post.getBoundingClientRect().top <= innerHeight * .3)] || links[0];
  if (current === active) return;
  active?.removeAttribute('aria-current');
  current.setAttribute('aria-current', 'location');
  active = current;
}
updateIndex();
window.addEventListener('scroll', updateIndex, {passive:true});
window.addEventListener('resize', updateIndex);

const figures = [...document.querySelectorAll('figure')];
const modal = document.querySelector('dialog');
const viewer = modal.querySelector('.viewer');
const enlarged = viewer.querySelector('img');
let slide;
function display(index) {
  slide = (index + figures.length) % figures.length;
  const figure = figures[slide];
  const image = figure.querySelector('img');
  viewer.classList.remove('zoom');
  enlarged.src = image.src;
  enlarged.alt = image.alt;
  modal.querySelector('p').textContent = image.alt;
  modal.querySelector('#original').href = image.src;
  modal.querySelector('#counter').textContent = (slide + 1) + ' / ' + figures.length;
}
figures.forEach((figure, index) => {
  const link = figure.querySelector('a');
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    display(index);
    modal.showModal();
  });
});
modal.querySelector('#close').onclick = () => modal.close();
modal.querySelector('#prev').onclick = () => display(slide - 1);
modal.querySelector('#next').onclick = () => display(slide + 1);
modal.addEventListener('keydown', event => {
  if (viewer.classList.contains('zoom')) return;
  if (event.key === 'ArrowLeft') display(slide - 1);
  if (event.key === 'ArrowRight') display(slide + 1);
});
enlarged.onclick = event => {
  const width = Math.min(viewer.clientWidth, viewer.clientHeight * enlarged.naturalWidth / enlarged.naturalHeight);
  const height = width * enlarged.naturalHeight / enlarged.naturalWidth;
  const x = .5 + (event.offsetX - viewer.clientWidth / 2) / width;
  const y = .5 + (event.offsetY - viewer.clientHeight / 2) / height;
  if (viewer.classList.toggle('zoom')) {
    viewer.scrollLeft = enlarged.width * x - viewer.clientWidth / 2;
    viewer.scrollTop = enlarged.height * y - viewer.clientHeight / 2;
  }
};
