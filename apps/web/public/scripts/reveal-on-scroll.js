(() => {
  if (!('IntersectionObserver' in window)) return;

  const selector = '[data-reveal]:not([data-revealed])';

  const reveal = (element, animate) => {
    element.removeAttribute('data-reveal-pending');
    element.setAttribute('data-revealed', animate ? 'true' : 'focus');
    observer.unobserve(element);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;

      if (target.matches(selector)) reveal(target, true);
    });
  }, { rootMargin: '0px 0px -24px 0px' });

  const observe = element => {
    element.setAttribute('data-reveal-pending', '');
    observer.observe(element);
  };

  const visitReveals = (node, visit) => {
    if (!(node instanceof Element)) return;

    if (node.matches(selector)) visit(node);

    node.querySelectorAll(selector).forEach(visit);
  };

  const mutations = new MutationObserver(records => {
    records.forEach(({ addedNodes, removedNodes }) => {
      removedNodes.forEach(node => {
        visitReveals(node, element => observer.unobserve(element));
      });
      addedNodes.forEach(node => {
        visitReveals(node, observe);
      });
    });
  });

  mutations.observe(document.documentElement, { childList: true, subtree: true });
  document.querySelectorAll(selector).forEach(observe);

  document.addEventListener('focusin', ({ target }) => {
    if (!(target instanceof Element)) return;

    for (let element = target.closest(selector); element; element = element.parentElement?.closest(selector)) {
      reveal(element, false);
    }
  });
})();
