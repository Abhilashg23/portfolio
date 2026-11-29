'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiMoon, FiSun } from 'react-icons/fi';

const items = [['Home', '/'], ['Work', '/projects/'], ['Experience', '/experience/'], ['About', '/about/'], ['Publications', '/publications/'], ['Resume', '/resume/']] as const;
const extra = [['Contact', '/contact/']] as const;
const preferences = [['dark', 'Dark'], ['light', 'Light'], ['system', 'System']] as const;
type Theme = (typeof preferences)[number][0];

function updateSelection(menu: HTMLDetailsElement | null) {
  const preference = document.documentElement.dataset.themePreference ?? 'dark';
  menu?.querySelectorAll<HTMLButtonElement>('button').forEach(option => {
    option.setAttribute('aria-pressed', String(option.value === preference));
  });
}

function ThemeMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  useEffect(() => {
    updateSelection(menu.current);
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && menu.current && !menu.current.contains(event.target)) {
        menu.current.open = false;
      }
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, []);

  function close() {
    if (menu.current) menu.current.open = false;
    trigger.current?.focus();
  }

  function changeTheme(preference: Theme) {
    document.documentElement.setAttribute('data-theme-preference', preference);
    try { localStorage.setItem('portfolio-theme', preference); } catch {}
    updateSelection(menu.current);
    close();
  }

  return <details className="theme-menu" ref={menu} onKeyDown={event => {
    if (event.key === 'Escape' && menu.current?.open) {
      event.preventDefault();
      close();
    }
  }}>
    <summary ref={trigger} onClick={() => updateSelection(menu.current)}><FiSun aria-hidden="true" className="sun-icon" /><FiMoon aria-hidden="true" className="moon-icon" /><span className="sr-only">Appearance</span></summary>
    <div className="theme-options" role="group" aria-label="Theme preference">
      {preferences.map(([value, label]) => <button type="button" key={value} value={value} aria-pressed={value === 'dark'} onClick={() => changeTheme(value)}>{label}</button>)}
    </div>
  </details>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const menuButton = useRef<HTMLElement>(null);

  function links(entries: ReadonlyArray<readonly [string, string]>) {
    return entries.map(([name, href]) => {
      const current = pathname.replace(/\/$/, '') === href.slice(0, -1);
      const active = current || (href !== '/' && pathname.startsWith(href));
      return <Link key={href} href={href} aria-current={current ? 'page' : undefined} className={active ? 'active' : undefined} onClick={event => {
        if (menu.current?.open) {
          if (event.detail === 0) menuButton.current?.focus();
          menu.current.open = false;
        }
      }}>{name}</Link>;
    });
  }

  return (
    <header className="site-header">
      <div className="header-inner">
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
        <ThemeMenu />
      </div>
    </header>
  );
}
