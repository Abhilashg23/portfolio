'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const revealSelector = '.stats > div, .project, .timeline-entry, .article-list > article, .research';

export function SiteMotion() {
  const path = usePathname();
  const previous = useRef(path);

  useEffect(() => {
    const main = document.querySelector<HTMLElement>('main');
    const preferences = matchMedia('(prefers-reduced-motion: reduce)');
    const changed = previous.current !== path;
    previous.current = path;
    if (!main) return;
    if (changed && document.activeElement?.matches('.site-header :focus-visible')) main.focus({ preventScroll: true });
    if (preferences.matches || !('IntersectionObserver' in window)) return;

    const animation = changed ? main.animate(
      [{ opacity: 0.94, transform: 'translateY(4px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 210, easing: 'ease-out' },
    ) : undefined;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preferences.matches) continue;
        entry.target.classList.add('motion-arrived');
      }
    }, { threshold: 0.15 });

    for (const item of main.querySelectorAll(revealSelector)) {
      if (!item.classList.contains('motion-arrived') && item.getBoundingClientRect().top >= window.innerHeight) observer.observe(item);
    }

    function handlePreference() {
      if (preferences.matches) animation?.cancel();
    }
    preferences.addEventListener('change', handlePreference);
    return () => {
      observer.disconnect();
      animation?.cancel();
      preferences.removeEventListener('change', handlePreference);
    };
  }, [path]);

  return null;
}
