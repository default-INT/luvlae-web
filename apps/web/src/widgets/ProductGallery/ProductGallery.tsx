'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';

import { interpolate } from '@/shared/lib/i18n';

import styles from './styles.module.scss';

import type { Dictionary } from '@/shared/config/i18n';

interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProductGalleryProps = { dictionary: Dictionary['productPage']['hero'] } & (
  | { variant: 'home'; images: GalleryImage[] }
  | { variant?: 'product'; unitsSoldCount: string; unitsSoldLabel: string }
);

export const ProductGallery = (props: ProductGalleryProps) => {
  const { dictionary, variant } = props;
  const name = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const home = variant === 'home';
  const thumbnailStrip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = thumbnailStrip.current;

    if (!strip || home || strip.scrollWidth <= strip.clientWidth) return;

    const active = strip.children.item(activeIndex);

    if (active instanceof HTMLElement) {
      strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
    }
  }, [activeIndex, home]);

  const sources = home ? props.images : Object.values(dictionary.galleryImages).map((alt, index) => ({
    src: `/images/luvlae-product-gallery-${index + 1}.webp`,
    alt,
    width: 1500,
    height: [1378, 1500, 1500, 1500, 1493, 1500][index],
  }));

  const images = sources.map((item, index) => ({
    ...item,
    id: `${name}-${index + 1}`,
    imageClass: styles[`image${index + 1}`],
    optionClass: styles[`option${index + 1}`],
  }));

  return (
    <div className={home ? `${styles.gallery} ${styles.home}` : styles.gallery} role='group' aria-label={dictionary.galleryLabel}>
      <div className={styles.galleryControl}>
        {images.map((item, index) => (
          <input
            className={`${styles.radio} ${item.optionClass}`}
            type='radio'
            name={name}
            id={item.id}
            key={item.id}
            aria-label={interpolate(dictionary.galleryImageLabel, { number: index + 1 })}
            checked={index === activeIndex}
            onChange={() => setActiveIndex(index)}
          />
        ))}
        <div className={styles.mainImage}>
          {images.map((item, index) => (
            <Image
              className={item.imageClass}
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              priority={!home && index === 0}
              sizes={home ? '(width < 760px) 70vw, (width < 1144px) 46vw, 524px' : '(max-width: 800px) 100vw, 56vw'}
              key={item.id}
            />
          ))}
          {!home && activeIndex === 0 && (
            <div className={styles.badge}>
              <strong>{props.unitsSoldCount}</strong>
              <span>{props.unitsSoldLabel}</span>
            </div>
          )}
          <button
            hidden={home}
            className={`${styles.galleryArrow} ${styles.previous}`}
            type='button'
            aria-label={dictionary.galleryPrevious}
            onClick={() => setActiveIndex(index => (index - 1 + images.length) % images.length)}
          >
            <span aria-hidden='true'>‹</span>
          </button>
          <button
            hidden={home}
            className={`${styles.galleryArrow} ${styles.next}`}
            type='button'
            aria-label={dictionary.galleryNext}
            onClick={() => setActiveIndex(index => (index + 1) % images.length)}
          >
            <span aria-hidden='true'>›</span>
          </button>
        </div>
        <div className={styles.thumbnails} ref={thumbnailStrip}>
          {images.map((item, index) => (
            <label className={item.optionClass} htmlFor={item.id} key={item.id}>
              <Image src={item.src} alt='' width={120} height={120}/>
              <span className={styles.visuallyHidden}>{interpolate(dictionary.galleryImageLabel, { number: index + 1 })}</span>
            </label>
          ))}
        </div>
      </div>
      {!home && <p className={styles.note}>{dictionary.galleryNote}</p>}
    </div>
  );
};
