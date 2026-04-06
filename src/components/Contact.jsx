import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col lg:flex-row justify-between gap-16 border-t border-b border-box py-16 lg:py-24">
          
          <div className="flex-1">
            <h2 className="text-6xl md:text-[6rem] font-black tracking-tighter leading-none mb-8 text-fg-light dark:text-fg-dark">
              Let's<br/>Connect.
            </h2>
            <p className="text-xl md:text-2xl font-light text-muted-light dark:text-muted-dark max-w-xl">
              Open to discussions on systems design, machine learning architectures, and serious engineering challenges.
            </p>
          </div>

          <div className="flex-1 w-full max-w-xl flex flex-col justify-center space-y-12">
            <div>
              <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-muted-light dark:text-muted-dark mb-4">Email</h3>
              <a href="mailto:adityasharma3921@gmail.com" className="text-xl md:text-3xl font-black text-fg-light dark:text-fg-dark hover:opacity-70 transition-opacity">
                adityasharma3921@gmail.com
              </a>
            </div>
            <div>
              <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-muted-light dark:text-muted-dark mb-4">X (Twitter)</h3>
              <a href="https://x.com/AdityaBuilds_Z" target="_blank" rel="noreferrer" className="text-2xl md:text-3xl font-black text-fg-light dark:text-fg-dark hover:opacity-70 transition-opacity">
                @AdityaBuilds_Z
              </a>
            </div>
            <div>
              <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-muted-light dark:text-muted-dark mb-4">LinkedIn</h3>
              <a href="https://www.linkedin.com/in/aditya-sharma-b14b5b28a" target="_blank" rel="noreferrer" className="text-2xl md:text-3xl font-black text-fg-light dark:text-fg-dark hover:opacity-70 transition-opacity">
                Aditya Sharma
              </a>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
