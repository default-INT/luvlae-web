(() => {
  const animations = new WeakMap();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.addEventListener('click', event => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;

    const summary = event.target.closest('summary');
    const disclosure = summary?.parentElement;

    if (!disclosure?.matches('details[data-animated-disclosure]')) return;

    const previous = animations.get(disclosure);
    const opening = previous ? !previous.opening : !disclosure.open;
    const startHeight = disclosure.getBoundingClientRect().height;

    previous?.animation.cancel();
    animations.delete(disclosure);
    disclosure.removeAttribute('data-animating');
    disclosure.removeAttribute('data-closing');

    if (reducedMotion.matches || typeof disclosure.animate !== 'function') {
      if (previous) disclosure.open = !opening;

      return;
    }

    const wasOpen = disclosure.open;
    disclosure.open = true;

    const openHeight = disclosure.getBoundingClientRect().height;
    const panelHeight = summary.nextElementSibling.getBoundingClientRect().height;
    const endHeight = opening ? openHeight : openHeight - panelHeight;
    let animation;

    try {
      animation = disclosure.animate(
        [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
        { duration: 280, easing: 'ease-in-out', fill: 'both' },
      );
    } catch {
      disclosure.open = previous ? !opening : wasOpen;

      return;
    }

    event.preventDefault();
    disclosure.setAttribute('data-animating', '');
    disclosure.toggleAttribute('data-closing', !opening);
    animations.set(disclosure, { animation, opening });

    animation.onfinish = () => {
      if (animations.get(disclosure)?.animation !== animation) return;

      disclosure.open = opening;
      disclosure.removeAttribute('data-animating');
      disclosure.removeAttribute('data-closing');
      animations.delete(disclosure);
      animation.cancel();
    };
  });
})();
