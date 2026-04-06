import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const GitHub = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-gray-200 dark:border-slate-800/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden"
      >
        {/* Background Gradients */}
        <div className="absolute -left-20 -top-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex-1">
            <div className="flex justify-center md:justify-start items-center gap-3 mb-4">
              <Github className="text-slate-800 dark:text-white" size={32} />
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Open Source & Code</h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-lg max-w-xl">
              I actively build and contribute to open source projects. Check out my repositories, latest commits, and system designs on GitHub.
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <a 
              href="https://github.com/Aditya-54" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-gray-100 text-white dark:text-slate-900 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              <Github size={24} />
              @Aditya-54
              <ExternalLink size={20} className="ml-1 opacity-70" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default GitHub;
