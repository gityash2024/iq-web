'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
export function Motion() {
  const route = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const draw = () => {
      frame = 0;
      root.style.setProperty(
        '--progress',
        String(scrollY / Math.max(1, root.scrollHeight - innerHeight)),
      );
      root.toggleAttribute('data-scrolled', scrollY > 8);
      if (!media.matches) root.style.setProperty('--scroll', String(Math.min(900, scrollY)));
    };
    const update = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new IntersectionObserver(
      (items) =>
        items.forEach((item) => {
          if (!item.isIntersecting) return;
          const el = item.target;
          if (!media.matches && item.boundingClientRect.top > 0) {
            const direction = el.getAttribute('data-enter');
            const offset = direction === 'left' ? '-28px 0' : direction === 'right' ? '28px 0' : '0 18px';
            el.animate(
              [
                { opacity: 0, translate: offset },
                { opacity: 1, translate: '0 0' },
              ],
              {
                duration: 560,
                delay: Math.min(150, item.boundingClientRect.left / 9),
                easing: 'cubic-bezier(.2,.8,.3,1)',
                fill: 'backwards',
              },
            );
          }
          observer.unobserve(el);
        }),
      { rootMargin: '0px 0px -3% 0px' },
    );
    document
      .querySelectorAll(
        'main .reveal,main .section-header,main .tile,main .person,main .benefit,main .job,main .standards a,main .pair > figure,main .article-copy > section',
      )
      .forEach((el) => {
        if (el.getBoundingClientRect().top >= innerHeight) observer.observe(el);
      });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [route]);
  return null;
}
