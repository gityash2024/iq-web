'use client';
import { useEffect } from 'react';
export function Motion() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal, .reveal-stagger, [data-count]'));
    const animateCount = (node: HTMLElement) => {
      const target = Number(node.dataset.count || 0); const decimals = Number(node.dataset.decimals || 0); const prefix = node.dataset.prefix || ''; const suffix = node.dataset.suffix || ''; const comma = node.dataset.comma === 'true'; const start = performance.now();
      const frame = (now: number) => { const progress = Math.min(1, (now - start) / 1100); const eased = 1 - Math.pow(1 - progress, 3); const value = (target * eased).toFixed(decimals); node.textContent = `${prefix}${comma ? Number(value).toLocaleString('en-IN') : value}${suffix}`; if (progress < 1) requestAnimationFrame(frame); };
      requestAnimationFrame(frame);
    };
    if (!('IntersectionObserver' in window)) { nodes.forEach(node => node.classList.add('in')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (!entry.isIntersecting) return; const node = entry.target as HTMLElement; node.classList.add('in'); if (node.dataset.count) animateCount(node); observer.unobserve(node); }), { threshold: .14, rootMargin: '0px 0px -8% 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}
