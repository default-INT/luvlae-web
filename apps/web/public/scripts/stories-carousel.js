(() => {
  const trackSelector = '[data-stories-track]';
  const paginationSelector = '[data-stories-pagination]';

  const getSnapLeft = track => {
    const padding = parseFloat(getComputedStyle(track).scrollPaddingInlineStart) || 0;

    return track.getBoundingClientRect().left + track.clientLeft + padding;
  };

  const getActiveIndex = track => {
    const snapLeft = getSnapLeft(track);
    let active = 0;
    let nearestDistance = Infinity;

    Array.from(track.children).forEach((slide, index) => {
      const distance = Math.abs(slide.getBoundingClientRect().left - snapLeft);

      if (distance >= nearestDistance) return;

      nearestDistance = distance;
      active = index;
    });

    return active;
  };

  const updatePosition = track => {
    const pagination = track.parentElement.querySelector(paginationSelector);

    if (!pagination) return;

    const active = pagination.children[getActiveIndex(track)];
    const previous = pagination.querySelector('[aria-current]');

    if (active === previous) return;

    previous?.removeAttribute('aria-current');
    active?.setAttribute('aria-current', 'true');
  };

  const moveTo = (track, index) => {
    const slide = track.children[Math.max(0, Math.min(track.children.length - 1, index))];

    if (!slide) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const left = track.scrollLeft + slide.getBoundingClientRect().left - getSnapLeft(track);
    track.scrollTo({ left, behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  const syncScroll = event => {
    const track = event.target;

    if (track instanceof HTMLElement && track.matches(trackSelector)) {
      updatePosition(track);
    }
  };

  document.addEventListener('scroll', syncScroll, { capture: true, passive: true });
  document.addEventListener('scrollend', syncScroll, true);

  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest(`${paginationSelector} > button`);

    if (!button) return;

    const track = document.getElementById(button.getAttribute('aria-controls'));

    if (!track?.matches(trackSelector)) return;

    moveTo(track, Array.from(button.parentElement.children).indexOf(button));
  });

  document.addEventListener('keydown', event => {
    const track = event.target;

    if (!(track instanceof HTMLElement) || !track.matches(trackSelector)) return;

    if (track.scrollWidth <= track.clientWidth) return;

    const active = getActiveIndex(track);

    const target = new Map([
      ['ArrowLeft', active - 1],
      ['ArrowRight', active + 1],
      ['Home', 0],
      ['End', track.children.length - 1],
    ]).get(event.key);

    if (target === undefined) return;

    event.preventDefault();
    moveTo(track, target);
  });

  const syncTracks = () => document.querySelectorAll(trackSelector).forEach(updatePosition);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncTracks, { once: true });

    return;
  }

  syncTracks();
})();
