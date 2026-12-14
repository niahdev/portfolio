const track = document.querySelector('.tour-track');
const controls = document.querySelector('.tour-controls');
const [previous, next] = controls.querySelectorAll('button');
const count = track.children.length;
controls.hidden = false;

function currentSlide() {
  return Math.round(track.scrollLeft / track.clientWidth);
}

function updateControls() {
  const index = currentSlide();
  previous.disabled = index <= 0;
  next.disabled = index >= count - 1;
  controls.querySelector('output').value = (index + 1) + ' / ' + count;
}

function moveSlide(direction) {
  const target = currentSlide() + direction;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.scrollTo({left: target * track.clientWidth, behavior: reduced ? 'auto' : 'smooth'});
}

previous.addEventListener('click', () => moveSlide(-1));
next.addEventListener('click', () => moveSlide(1));
track.addEventListener('scroll', updateControls, {passive: true});
track.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    moveSlide(event.key === 'ArrowRight' ? 1 : -1);
  }
});
updateControls();
