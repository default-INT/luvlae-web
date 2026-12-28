import styles from './styles.module.scss';

interface Props {
  copy: { label: string; play: string; pause: string; mute: string; unmute: string; fallback: string };
}

export const ProductVideo = (props: Props) => {
  const { copy } = props;
  return (
    <section className={styles.section} aria-label={copy.label} data-product-film suppressHydrationWarning>
      <script src='/scripts/product-film.js' async/>
      <video
        className={styles.video}
        width={1280}
        height={720}
        preload='none'
        loop
        muted
        controls
        poster='/video/luvlae-home-film-poster.webp'
        playsInline
        aria-label={copy.label}
        suppressHydrationWarning
      >
        <source src='/video/product-video.mp4' type='video/mp4'/>
        <source src='/video/product-video.webm' type='video/webm'/>
        <a href='/video/product-video.mp4'>{copy.fallback}</a>
      </video>
      <a
        className={styles.fallback}
        href='/video/product-video.mp4'
        data-film-fallback
        hidden
        suppressHydrationWarning
      >
        {copy.fallback}
      </a>
      <div className={styles.controls} data-film-controls hidden suppressHydrationWarning>
        <button
          type='button'
          aria-label={copy.play}
          data-film-play={copy.play}
          data-film-pause={copy.pause}
          suppressHydrationWarning
        >
          <svg viewBox='0 0 24 24' width='22' height='22' fill='currentColor' aria-hidden='true'>
            <path data-film-playing d='M6 4h4v16H6zm8 0h4v16h-4z'/>
            <path data-film-paused d='M7 4v16l14-8z'/>
          </svg>
        </button>
        <button
          type='button'
          aria-label={copy.unmute}
          aria-pressed={false}
          data-film-mute={copy.mute}
          data-film-unmute={copy.unmute}
          suppressHydrationWarning
        >
          <svg
            viewBox='0 0 24 24'
            width='22'
            height='22'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.7'
            strokeLinecap='round'
            strokeLinejoin='round'
            aria-hidden='true'
          >
            <path d='M11 4 5 9H2v6h3l6 5V4Z'/>
            <path data-film-muted d='m16 9 6 6m0-6-6 6'/>
            <path data-film-audible d='M15 8a6 6 0 0 1 0 8M18 4a11 11 0 0 1 0 16'/>
          </svg>
        </button>
      </div>
    </section>
  );
};
