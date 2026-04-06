import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Playground from './components/Playground';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="relative min-h-screen bg-bg-light dark:bg-bg-dark text-fg-light dark:text-fg-dark transition-colors duration-300 font-sans">
      <Navbar />
      
      <main>
        <Hero />
        <Playground />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      
      <Footer />

      {/* Floating Theme Toggle */}
      <button
        onClick={toggleDarkMode}
        className="fixed bottom-8 right-8 p-4 rounded-full bg-white dark:bg-white text-black shadow-2xl z-50 hover:scale-110 active:scale-95 transition-transform border border-gray-200 focus:outline-none flex items-center justify-center"
        aria-label="Toggle Dark Mode"
      >
        {darkMode ? <Moon size={24} className="fill-black text-black" /> : <Moon size={24} />}
      </button>
    </div>
  );
}

export default App;
