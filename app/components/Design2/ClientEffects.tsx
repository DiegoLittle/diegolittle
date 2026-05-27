'use client';

import { useEffect } from 'react';

export default function ClientEffects() {
  useEffect(() => {
    // Scroll reveal + skill bar animation
    const reveals = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');

          const fill = entry.target.querySelector<HTMLElement>('[data-width]');
          if (fill) {
            setTimeout(() => {
              const pct = parseFloat(fill.dataset.width ?? '0') * 100;
              fill.style.width = `${pct}%`;
            }, 300);
          }

          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => observer.observe(el));

    // 3D tilt effect on glass cards
    type Handler = { card: HTMLElement; move: (e: MouseEvent) => void; leave: () => void };
    const handlers: Handler[] = [];

    document.querySelectorAll<HTMLElement>('.glass-hover').forEach((card) => {
      const move = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-4px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
      };
      const leave = () => { card.style.transform = ''; };
      card.addEventListener('mousemove', move);
      card.addEventListener('mouseleave', leave);
      handlers.push({ card, move, leave });
    });

    return () => {
      observer.disconnect();
      handlers.forEach(({ card, move, leave }) => {
        card.removeEventListener('mousemove', move);
        card.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return null;
}
