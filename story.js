document.querySelectorAll('.story').forEach((story) => {
  const slides = story.querySelector('.slides');
  const pager = story.querySelector('.pager');
  const [previous, next] = pager.querySelectorAll('button');
  pager.hidden = false;

  function updateControls() {
    const showingCode = slides.scrollLeft > slides.clientWidth / 2;
    previous.disabled = !showingCode;
    next.disabled = showingCode;
  }

  function show(index) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    slides.scrollTo({ left: index * slides.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  }

  previous.addEventListener('click', () => show(0));
  next.addEventListener('click', () => show(1));
  slides.addEventListener('scroll', updateControls, { passive: true });
  slides.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(event.key === 'ArrowRight' ? 1 : 0);
    }
  });
  updateControls();
});
