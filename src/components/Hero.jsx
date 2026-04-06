import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24">
      <div className="section-padding w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-[2px] bg-black dark:bg-white"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-muted-light dark:text-muted-dark">
              Engineering Student
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-none text-fg-light dark:text-fg-dark mb-[1vw]">
            Aditya
          </h1>
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-none text-muted-light dark:text-muted-dark opacity-50 mb-12">
            Sharma
          </h1>

          <p className="text-xl md:text-3xl font-light text-muted-light dark:text-muted-dark max-w-3xl leading-relaxed">
            Building scalable systems, real-time applications, and intelligent AI pipelines. Let's make things fast, stark, and mathematically beautiful.
          </p>

          <div className="mt-16 flex items-center gap-8">
            <a href="#projects" className="group flex items-center text-xs font-bold uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">
              View Projects 
              <span className="ml-4 w-8 h-[2px] bg-black dark:bg-white group-hover:w-12 transition-all"></span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
