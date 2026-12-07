'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Boxes, CircleDot, Command, FolderGit2, Github, GitPullRequest, House, Menu, Moon, Search, Settings, Star, Sun, X } from 'lucide-react';

const routes = [
  ['/', 'Home', House], ['/github', 'GitHub', Github], ['/repositories', 'Repositories', FolderGit2],
  ['/stars', 'Stars', Star], ['/issues', 'Issues', CircleDot], ['/pull-requests', 'Pull requests', GitPullRequest],
  ['/settings', 'Settings', Settings],
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const theme = localStorage.getItem('devhub-theme');
    if (theme) document.documentElement.dataset.theme = theme;
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (!dialog.current?.open) dialog.current?.showModal();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);
  function toggleTheme() {
    const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('devhub-theme', theme);
  }

  return <>
    <a href="#main" className="skip">Skip to content</a>
    <div className="frame">
      <button className="icon mobile-menu" aria-label="Toggle navigation" aria-expanded={menu} aria-controls="sidebar" onClick={() => setMenu(!menu)}><Menu size={20}/></button>
      <aside id="sidebar" className={menu ? 'sidebar open' : 'sidebar'}>
        <Link href="/" className="brand" onClick={() => setMenu(false)}><span className="logo"><Boxes size={22}/></span><span>DevHub<small>SHADEX</small></span></Link>
        <nav aria-label="Workspace">
          {routes.map(([href, label, Icon]) => {
            const active = href === '/' ? path === '/' : path === href || path.startsWith(href + '/');
            return <Link key={href} href={href} aria-current={active ? 'page' : undefined} onClick={() => setMenu(false)}><Icon size={17}/>{label}</Link>;
          })}
        </nav>
        <div className="side-bottom">DevHub <span>0.1.0</span></div>
      </aside>
      <div className="body">
        <header className="topbar">
          <span className="breadcrumb">Workspace <span>/</span> {routes.find(([href]) => href === path)?.[1] ?? 'Repository'}</span>
          <div className="header-actions">
            <button className="search" onClick={() => dialog.current?.showModal()}><Search size={16}/><span>Search workspace</span><kbd><Command size={12}/> K</kbd></button>
            <button className="icon" aria-label="Toggle color theme" onClick={toggleTheme}><Sun className="sun" size={18}/><Moon className="moon" size={18}/></button>
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
      </div>
    </div>
    <dialog ref={dialog} onClose={() => setQuery('')} aria-label="Workspace commands">
      <div className="command-head"><input aria-label="Find a page or repository" placeholder="Find a page or repository…" value={query} onChange={event => setQuery(event.target.value)}/><button className="icon" aria-label="Close search" onClick={() => dialog.current?.close()}><X size={16}/></button></div>
      <nav aria-label="Search results">
        {routes.filter(([, label]) => label.toLowerCase().includes(query.toLowerCase())).map(([href, label, Icon]) => <Link key={href} href={href} onClick={() => dialog.current?.close()}><Icon size={16}/>{label}</Link>)}
        {query.trim() && <Link href={'/repositories?q=' + encodeURIComponent(query)} onClick={() => dialog.current?.close()}><Search size={16}/>Search repositories for “{query}”</Link>}
      </nav>
    </dialog>
  </>;
}
