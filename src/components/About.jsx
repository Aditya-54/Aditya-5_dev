import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="section-padding bg-[#fafafa] dark:bg-[#080808]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32">
          {/* Left Side: Massive Title */}
          <div className="flex-shrink-0">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] uppercase">
              <span className="block text-black dark:text-white">About</span>
              <span className="block text-muted-light dark:text-muted-dark">Me.</span>
            </h2>
          </div>

          {/* Right Side: Content */}
          <div className="flex-1 space-y-12">
            <p className="text-2xl md:text-4xl font-medium tracking-tight text-fg-light dark:text-fg-dark leading-snug">
              I started my journey captivated by the pure elegance of mathematics, which naturally led me into the fascinating world of complex algorithms and scalable systems.
            </p>
            
            <div className="space-y-6 text-lg tracking-wide text-muted-light dark:text-muted-dark font-light">
              <p>
                My professional goal is the intersection of raw performance and algorithmic implementation. Whether it is reducing latency in real-time WebRTC architectures or fine-tuning AI pipelines, I aim to provide mathematically sound, production-ready solutions.
              </p>
              
              <p>
                A core piece of my work philosophy is treating engineering as a craft—believing that understanding the fundamental calculus and mathematics underpinning our tools is the key to creating extraordinary software.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-box">
              <div>
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-black dark:text-white mb-2">Primary Focus</h3>
                <p className="text-sm font-medium text-muted-light dark:text-muted-dark uppercase tracking-widest">Backend & Systems Design</p>
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-black dark:text-white mb-2">Secondary Focus</h3>
                <p className="text-sm font-medium text-muted-light dark:text-muted-dark uppercase tracking-widest">AI / ML Pipelines</p>
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-black dark:text-white mb-2">Interests</h3>
                <p className="text-sm font-medium text-muted-light dark:text-muted-dark uppercase tracking-widest">Software Development & ML Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
