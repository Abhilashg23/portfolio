'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiSun } from 'react-icons/fi';

const items = [['Work', '/projects/'], ['About', '/about/'], ['Publications', '/publications/'], ['Resume', '/resume/']] as const;
const extra = [['Experience', '/experience/'], ['Contact', '/contact/']] as const;
type Theme = 'dark' | 'light' | 'system';

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLElement>(null);
  const theme = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const preference = document.documentElement.dataset.themePreference as Theme | undefined;
    if (theme.current) theme.current.value = preference ?? 'dark';
  }, []);

  function selectTheme(preference: Theme) {
    document.documentElement.dataset.themePreference = preference;
    try { localStorage.setItem('portfolio-theme', preference); } catch {}
  }

  function links(entries: ReadonlyArray<readonly [string, string]>) {
    return entries.map(([name, href]) => {
      const current = pathname.replace(/\/$/, '') === href.slice(0, -1);
      const active = current || pathname.startsWith(href);
      return <Link key={href} href={href} aria-current={current ? 'page' : undefined} className={active ? 'active' : undefined} onClick={() => {
        if (menu.current) menu.current.open = false;
      }}>{name}</Link>;
    });
  }

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label="Abhilash G home">AG<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Primary">{links(items)}</nav>
        <details className="mobile-nav" ref={menu} onKeyDown={(event) => {
          if (event.key === 'Escape' && menu.current?.open) {
            menu.current.open = false;
            menuButton.current?.focus();
          }
        }}>
          <summary ref={menuButton}><FiMenu aria-hidden="true" /> Menu</summary>
          <nav aria-label="Mobile primary">{links([...items, ...extra])}</nav>
        </details>
        <label className="theme-control"><FiSun aria-hidden="true" /><span className="sr-only">Appearance</span>
          <select ref={theme} defaultValue="dark" onChange={(event) => selectTheme(event.target.value as Theme)}>
            <option value="dark">Dark</option><option value="light">Light</option><option value="system">System</option>
          </select>
        </label>
      </div>
    </header>
  );
}
