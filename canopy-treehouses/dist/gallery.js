(() => {
  const gallery = document.querySelector('#gallery-photos');
  const toolbar = document.querySelector('.gallery-toolbar');
  const filters = [...toolbar.querySelectorAll('[data-filter]')];
  const photoCount = toolbar.querySelector('.gallery-count');
  const dialog = document.querySelector('#gallery dialog');
  const enlarged = dialog.querySelector('.viewer-photo');
  const viewerTitle = dialog.querySelector('#viewer-title');
  const viewerDescription = dialog.querySelector('.viewer-description');
  const viewerPosition = dialog.querySelector('.viewer-position');
  const viewerControls = dialog.querySelector('.viewer-controls');
  const thumbnails = dialog.querySelector('.viewer-thumbnails');

  const cards = [...gallery.querySelectorAll('.gallery-card')];
  let visibleLinks = [];
  let currentIndex = 0;
  let lastWheelStep = 0;
  let swipeStart = null;

  function renderThumbnails() {
    thumbnails.replaceChildren(...visibleLinks.map((link, index) => {
      const button = document.createElement('button');
      const photo = link.querySelector('img');
      const title = link.closest('figure').querySelector('h3').textContent;
      const thumbnail = document.createElement('img');

      button.type = 'button';
      button.setAttribute('aria-label', `Photo ${index + 1}: ${title}`);
      thumbnail.src = photo.src;
      thumbnail.alt = '';
      thumbnail.loading = 'lazy';
      button.append(thumbnail);
      button.addEventListener('click', () => showPhoto(index));
      return button;
    }));
    thumbnails.hidden = visibleLinks.length < 2;
  }

  function filterGallery(category) {
    for (const filter of filters) {
      filter.setAttribute('aria-pressed', String(filter.dataset.filter === category));
    }
    for (const card of cards) {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    }
    visibleLinks = cards.filter((card) => !card.hidden).map((card) => card.querySelector('a'));
    photoCount.textContent = visibleLinks.length === 1 ? '1 photo' : `${visibleLinks.length} photos`;
  }

  function showPhoto(index) {
    currentIndex = (index + visibleLinks.length) % visibleLinks.length;
    const link = visibleLinks[currentIndex];
    const card = link.closest('figure');
    enlarged.src = link.href;
    enlarged.alt = link.querySelector('img').alt;
    viewerTitle.textContent = card.querySelector('h3').textContent;
    viewerDescription.textContent = `${enlarged.alt}.`;
    viewerPosition.textContent = `${card.querySelector('small').textContent} · ${currentIndex + 1} of ${visibleLinks.length}`;
    viewerControls.hidden = visibleLinks.length < 2;
    thumbnails.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const selected = thumbnails.children[currentIndex];
    selected.setAttribute('aria-current', 'true');
    if (dialog.open) revealThumbnail();
  }

  function revealThumbnail() {
    if (!thumbnails.hidden) {
      const selected = thumbnails.children[currentIndex];
      const strip = thumbnails.getBoundingClientRect();
      const item = selected.getBoundingClientRect();
      if (item.left < strip.left) thumbnails.scrollLeft += item.left - strip.left;
      if (item.right > strip.right) thumbnails.scrollLeft += item.right - strip.right;
    }
  }

  for (const filter of filters) {
    filter.addEventListener('click', () => filterGallery(filter.dataset.filter));
  }
  filterGallery('all');
  toolbar.hidden = false;

  gallery.addEventListener('click', (event) => {
    const link = event.target.closest('.gallery-link');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const index = visibleLinks.indexOf(link);
    if (index < 0 || typeof dialog.showModal !== 'function') return;

    lastWheelStep = 0;
    swipeStart = null;
    renderThumbnails();
    showPhoto(index);
    dialog.showModal();
    event.preventDefault();
    revealThumbnail();
  });

  dialog.querySelector('.viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
    const control = event.target.closest('[data-step]');
    if (control) showPhoto(currentIndex + Number(control.dataset.step));
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
  });

  enlarged.addEventListener('wheel', (event) => {
    if (event.ctrlKey || visibleLinks.length < 2) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    const now = performance.now();
    if (lastWheelStep && now - lastWheelStep < 350) return;
    lastWheelStep = now;
    showPhoto(currentIndex + Math.sign(delta));
  }, { passive: false });

  enlarged.addEventListener('touchstart', (event) => {
    swipeStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });

  enlarged.addEventListener('touchend', (event) => {
    const start = swipeStart;
    swipeStart = null;
    if (!start || event.touches.length || visibleLinks.length < 2) return;
    const end = event.changedTouches[0];
    const horizontal = end.clientX - start.clientX;
    const vertical = end.clientY - start.clientY;
    if (Math.abs(horizontal) >= 45 && Math.abs(horizontal) > Math.abs(vertical)) {
      showPhoto(currentIndex - Math.sign(horizontal));
    }
  });

  enlarged.addEventListener('touchcancel', () => {
    swipeStart = null;
  });
})();
