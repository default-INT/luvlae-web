(() => {
  const init = section => {
    const video = section.querySelector('video');
    const controls = section.querySelector('[data-film-controls]');
    const fallback = section.querySelector('[data-film-fallback]');
    const playback = controls.querySelector('[data-film-play]');
    const audio = controls.querySelector('[data-film-mute]');
    const lifetime = new AbortController();
    const listener = { signal: lifetime.signal };
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let userPaused = false;
    let manualPlay = false;

    const syncControls = () => {
      section.toggleAttribute('data-film-ready', video.readyState >= 2);
      section.toggleAttribute('data-film-active', !video.paused);
      section.toggleAttribute('data-film-silent', video.muted);
      playback.setAttribute('aria-label', video.paused ? playback.dataset.filmPlay : playback.dataset.filmPause);
      audio.setAttribute('aria-label', video.muted ? audio.dataset.filmUnmute : audio.dataset.filmMute);
      audio.setAttribute('aria-pressed', String(!video.muted));
    };

    const showError = () => {
      controls.hidden = true;
      fallback.hidden = false;
    };

    const play = () => {
      void video.play().catch(syncControls);
    };

    const syncPlayback = () => {
      const canPlay = visible && !document.hidden && !userPaused;
      const allowsMotion = !motion.matches || manualPlay;

      if (canPlay && allowsMotion) {
        play();

        return;
      }

      video.pause();
    };

    playback.addEventListener('click', () => {
      userPaused = !video.paused;

      if (userPaused) {
        video.pause();

        return;
      }

      manualPlay = true;
      play();
    });

    audio.addEventListener('click', () => {
      video.muted = !video.muted;
    });

    ['play', 'pause', 'volumechange', 'loadeddata'].forEach(event => {
      video.addEventListener(event, syncControls);
    });
    video.addEventListener('error', showError);
    video.querySelector('source:last-of-type').addEventListener('error', showError);
    document.addEventListener('visibilitychange', syncPlayback, listener);
    motion.addEventListener('change', syncPlayback, listener);

    video.controls = false;
    controls.hidden = false;
    syncControls();

    let observer;

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && entry.intersectionRatio >= 0.1;
        syncPlayback();
      }, { threshold: 0.1 });

      observer.observe(video);
    }

    return () => {
      observer?.disconnect();
      lifetime.abort();
      video.pause();
    };
  };

  let current;
  let cleanup;

  const sync = () => {
    const section = document.querySelector('[data-product-film]');

    if (section === current || (section && !section.querySelector('[data-film-unmute]'))) return;

    cleanup?.();
    current = section;
    cleanup = section ? init(section) : undefined;
  };

  const observer = new MutationObserver(sync);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  sync();
})();
