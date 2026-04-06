import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#111111] dark:bg-[#050505] text-white pt-32 pb-12 px-6 md:px-12 lg:px-24 border-t border-gray-900 border-box">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-end gap-16 mb-24">
        
        {/* Massive ASCII / Typographic Art Style Logo */}
        <div className="font-mono text-[8vw] md:text-[6rem] leading-none font-black tracking-tighter opacity-80 select-none">
          Aditya.
        </div>
        
        <div className="flex gap-24">
          {/* Socials Column */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8">Socials</h4>
            <a href="https://github.com/Aditya-54" target="_blank" rel="noreferrer" className="block text-sm uppercase tracking-wider font-bold hover:text-gray-400 transition-colors">
              GitHub
            </a>
            <a href="https://x.com/AdityaBuilds_Z" target="_blank" rel="noreferrer" className="block text-sm uppercase tracking-wider font-bold hover:text-gray-400 transition-colors">
              X (Twitter)
            </a>
            <a href="https://www.linkedin.com/in/aditya-sharma-b14b5b28a" target="_blank" rel="noreferrer" className="block text-sm uppercase tracking-wider font-bold hover:text-gray-400 transition-colors">
              LinkedIn
            </a>
            <a href="mailto:adityasharma3921@gmail.com" className="block text-sm uppercase tracking-wider font-bold hover:text-gray-400 transition-colors">
              Email
            </a>
          </div>

          {/* Legal Column */}
          <div className="space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 mb-8">Legal</h4>
            <a href="#" className="block text-sm uppercase tracking-wider font-bold hover:text-gray-400 transition-colors">
              Privacy
            </a>
            <a href="#" className="block text-sm uppercase tracking-wider font-bold hover:text-gray-400 transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800 text-[10px] uppercase font-bold tracking-[0.2em] text-gray-500">
        <div>© {new Date().getFullYear()} ADITYA SHARMA</div>
        <div>ALL RIGHTS RESERVED</div>
      </div>
    </footer>
  );
};

export default Footer;
