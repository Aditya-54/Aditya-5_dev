import React, { useCallback, useEffect, useState } from 'react';
import { LensProvider } from './lib/lens';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LiveShowcase from './components/LiveShowcase';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Playground from './components/Playground';
import GitHubActivity from './components/GitHubActivity';
import MoreWork from './components/MoreWork';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PreviewModal from './components/PreviewModal';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';
import Toast from './components/Toast';

function initialDark() {
  try {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
  } catch { /* storage blocked */ }
  return true; // dark is the site's signature look
}

function App() {
  const [dark, setDark] = useState(initialDark);
  const [preview, setPreview] = useState(null);   // { title, url }
  const [project, setProject] = useState(null);   // project object
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
  }, [dark]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const notify = useCallback((msg) => {
    setToast(msg);
    window.clearTimeout(notify.t);
    notify.t = window.setTimeout(() => setToast(''), 2200);
  }, []);

  const actions = {
    openPreview: (title, url) => setPreview({ title, url }),
    openProject: setProject,
    toggleTheme: () => setDark((d) => !d),
    openPalette: () => setPaletteOpen(true),
    notify,
  };

  return (
    <LensProvider>
      <div className="relative min-h-screen bg-bg-light dark:bg-bg-dark text-fg-light dark:text-fg-dark font-sans transition-colors duration-300">
        <div className="noise pointer-events-none fixed inset-0 z-0" aria-hidden />
        <Navbar dark={dark} actions={actions} />
        <main className="relative z-10">
          <Hero actions={actions} />
          <LiveShowcase actions={actions} />
          <Projects actions={actions} />
          <Experience actions={actions} />
          <Skills />
          <GitHubActivity />
          <Playground />
          <MoreWork />
          <Resume />
          <Contact actions={actions} />
        </main>
        <Footer />

        <PreviewModal preview={preview} onClose={() => setPreview(null)} />
        <ProjectModal project={project} onClose={() => setProject(null)} actions={actions} />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} actions={actions} />
        <Toast message={toast} />
      </div>
    </LensProvider>
  );
}

export default App;
