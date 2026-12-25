(() => {
  const track = document.querySelector('#service-options');
  const controls = document.querySelector('.service-controls');
  const previous = controls.querySelector('[data-service-step="-1"]');
  const next = controls.querySelector('[data-service-step="1"]');
  const cards = [...track.children];

  function updateServiceControls() {
    const lastPosition = track.scrollWidth - track.clientWidth;
    controls.hidden = lastPosition <= 1;
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= lastPosition - 1;
  }

  controls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-service-step]');
    if (!button) return;
    const cardStep = cards[1].offsetLeft - cards[0].offsetLeft;
    track.scrollBy({ left: cardStep * Number(button.dataset.serviceStep) });
  });

  track.addEventListener('scroll', updateServiceControls, { passive: true });
  new ResizeObserver(updateServiceControls).observe(track);
  updateServiceControls();
})();
