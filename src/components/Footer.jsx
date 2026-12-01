import React from 'react';
import { profile } from '../data/content';

const Footer = () => (
  <footer className="relative z-10 border-t border-gray-200 dark:border-white/10">
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-8 flex flex-col sm:flex-row gap-3 items-center justify-between text-sm text-gray-500">
      <p>© {new Date().getFullYear()} {profile.name}. Built with React, Tailwind & Framer Motion.</p>
      <p className="font-mono text-xs">Press <kbd className="rounded border border-gray-300 dark:border-white/15 px-1">Ctrl</kbd> + <kbd className="rounded border border-gray-300 dark:border-white/15 px-1">K</kbd> to jump anywhere</p>
    </div>
  </footer>
);

export default Footer;
