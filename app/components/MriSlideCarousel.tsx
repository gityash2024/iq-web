'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const slides = [
  { src: '/studio/solutions/mri-slides/axial.png', alt: 'Brain MRI axial view with AI segmentation overlay' },
  { src: '/studio/solutions/mri-slides/orbit.png', alt: 'Brain MRI orbit view with AI segmentation overlay' },
  { src: '/studio/solutions/mri-slides/coronal.png', alt: 'Brain MRI coronal view with AI segmentation overlay' },
] as const;

export function MriSlideCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % slides.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused]);

  function move(direction: number) {
    setActive((current) => (current + direction + slides.length) % slides.length);
  }

  return (
    <div
      className="mri-slide-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const distance = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
        touchStart.current = null;
      }}
      aria-label="Brain MRI slide carousel"
    >
      <div className="mri-slide-frame">
        {slides.map((slide, index) => (
          <Image
            key={slide.src}
            className={`mri-slide${index === active ? ' is-active' : ''}`}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            loading={index === 0 ? 'eager' : 'lazy'}
            sizes="(max-width: 740px) 92vw, 48vw"
          />
        ))}
      </div>
      <div className="mri-slide-dots" role="tablist" aria-label="MRI slide navigation">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={`Show MRI slide ${index + 1}`}
            className={index === active ? 'is-active' : ''}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
