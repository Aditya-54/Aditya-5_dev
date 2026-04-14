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
              I like building things that work well and are easy to reason about. That interest started with math and eventually turned into software and research.
            </p>

            <div className="space-y-6 text-lg tracking-wide text-muted-light dark:text-muted-dark font-light">
              <p>
                Most of my time goes into backend systems and AI pipelines. I care about getting the fundamentals right before reaching for abstractions.
              </p>
              <p>
                On the research side, I am currently digging into audio processing, NLP, and low-level language abstraction. I find the space where theory meets implementation the most interesting place to work.
              </p>
              <p>
                I write code the way I'd want to read it — clear, deliberate, and without unnecessary noise.
              </p>
            </div>

            {/* Closing Quote */}
            <blockquote className="border-l-2 border-black dark:border-white pl-6 space-y-1">
              <p className="text-base italic text-muted-light dark:text-muted-dark font-light tracking-wide">
                "Space is the canvas, matrices are the language, and computation is the act of asking the universe a question."
              </p>
            </blockquote>

            <div className="grid md:grid-cols-3 gap-8 pt-8 border-t border-box">
              <div>
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-black dark:text-white mb-2">Primary Focus</h3>
                <p className="text-sm font-medium text-muted-light dark:text-muted-dark uppercase tracking-widest">Backend & Systems Design</p>
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-black dark:text-white mb-2">Research Interests</h3>
                <p className="text-sm font-medium text-muted-light dark:text-muted-dark uppercase tracking-widest">Audio Processing & NLP</p>
              </div>
              <div>
                <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-black dark:text-white mb-2">Exploring</h3>
                <p className="text-sm font-medium text-muted-light dark:text-muted-dark uppercase tracking-widest">Low-level Language Abstraction</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
