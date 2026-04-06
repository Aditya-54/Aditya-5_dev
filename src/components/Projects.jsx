import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'LumenRTC',
    category: 'Peer-to-Peer Video',
    description: 'LumenRTC is a peer-to-peer video calling application that leverages local GPU hardware for real-time video enhancement. It utilizes a Python backend for media processing and a React frontend for the user interface.',
    link: 'https://github.com/Aditya-54/Video-call-Stremo-LumenRTC'
  },
  {
    title: 'YT-short-automation()',
    category: 'AI Shorts Engine',
    description: 'A production-ready system for generating and publishing short-form video content. Supports two workflows: turning long-form YouTube videos into vertical clips with AI-selected hooks, and generating full shorts from a topic using script generation, text-to-speech, and background templates.',
    link: 'https://github.com/Aditya-54/yt-insta-short-video-automation'
  },
  {
    title: 'MangaScribe',
    category: 'SOTA Context-Aware Pipeline',
    description: 'A high-performance computer vision and AI translation pipeline for high-quality manga and manhwa scanlation. Incorporates YOLOv8 object detection, advanced OCR, LaMa neural inpainting, and Lingo.dev context-aware AI translation.',
    link: 'https://github.com/Aditya-54/Manga-Manhwa-Scripte-page-Translation'
  },
  {
    title: 'LexiSwap AI',
    category: 'Groq/Llama 3 Extension',
    description: 'LexiSwap AI is a Chrome Extension that performs context-aware lexical simplification for scientific and academic text. It uses a FastAPI backend powered by Groq (Llama 3) to provide accurate simplifications.',
    link: 'https://github.com/Aditya-54/Lexi-Swap'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding bg-[#fafafa] dark:bg-[#080808] border-y border-box">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="heading-giant">
          <span className="heading-white-part">My</span> <span className="heading-gray-part">Projects</span>
        </h2>
        
        <div className="flex items-center gap-4 mb-16 border-b border-box pb-4">
          <span className="text-xs uppercase font-bold tracking-[0.3em] text-muted-light dark:text-muted-dark">
            Selected Works
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.a 
              href={project.link}
              target="_blank"
              rel="noreferrer"
              key={idx}
              className="group block"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="h-[400px] bg-gray-200 dark:bg-[#111] overflow-hidden mb-6 flex items-center justify-center p-8 transition-colors group-hover:bg-black group-hover:dark:bg-white group-hover:text-white group-hover:dark:text-black">
                <h3 className="text-4xl md:text-5xl font-black text-center uppercase tracking-tighter leading-tight transition-transform group-hover:scale-105">
                  {project.title}
                </h3>
              </div>
              
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h4 className="text-xl font-bold mb-2 text-fg-light dark:text-fg-dark">
                    {project.title}
                  </h4>
                  <p className="text-muted-light dark:text-muted-dark max-w-md line-clamp-3">
                    {project.description}
                  </p>
                </div>
                <div className="text-xs uppercase font-bold tracking-widest text-muted-light dark:text-muted-dark whitespace-nowrap pt-1">
                  {project.category}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
