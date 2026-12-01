import React, { useEffect, useState } from 'react';
import { Command, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { resumeForLens } from '../data/content';
import { useLens } from '../lib/lens';

export const sections = [
  { id: 'live', label: 'Live' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'github', label: 'GitHub' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ dark, actions }) => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { lens } = useLens();
  const resume = resumeForLens(lens);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // highlight the section currently in view
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'backdrop-blur-xl bg-white/75 dark:bg-black/60 border-b border-gray-200/70 dark:border-white/10' : ''
      }`}
    >
      <nav className="max-w-[1400px] mx-auto flex items-center justify-between px-4 sm:px-6 md:px-12 lg:px-24 h-16">
        <a href="#top" className="flex items-center gap-2 font-black tracking-tighter text-lg" aria-label="Back to top">
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-black text-white dark:bg-white dark:text-black text-xs">AS</span>
          <span className="hidden sm:inline">Aditya Sharma</span>
        </a>

        <ul className="hidden lg:flex items-center gap-1 text-sm">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  active === s.id
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={actions.openPalette}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-white/15 px-3 py-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            aria-label="Open command palette"
          >
            <Command size={13} /> Search
            <kbd className="font-mono text-[10px] rounded border border-gray-300 dark:border-white/15 px-1">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
          </button>
          <a
            href={resume.file}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-black text-white dark:bg-white dark:text-black px-3.5 py-1.5 text-xs font-semibold hover:opacity-85 transition-opacity"
            title={`Download the ${resume.title} resume (PDF)`}
          >
            <Download size={13} /> Resume
          </a>
          <button
            onClick={actions.toggleTheme}
            className="grid place-items-center w-9 h-9 rounded-full border border-gray-300 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden grid place-items-center w-9 h-9 rounded-full border border-gray-300 dark:border-white/15"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-gray-200 dark:border-white/10 bg-white/95 dark:bg-black/90 backdrop-blur-xl">
          <ul className="px-4 py-3 grid grid-cols-2 gap-1">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-black/5 dark:hover:bg-white/10">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
