import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MonitorPlay } from 'lucide-react';
import { experience, profile } from '../data/content';
import { matchesLens, useLens } from '../lib/lens';
import BrowserFrame from './BrowserFrame';
import SectionHeading from './SectionHeading';

const Experience = ({ actions }) => {
  const { lens } = useLens();

  return (
    <section id="experience" className="section-padding">
      <SectionHeading eyebrow="Beyond side projects" white="Experience &" gray="research" />

      <ol className="relative border-l border-gray-200 dark:border-white/10 ml-2 space-y-10">
        {experience.map((item, i) => {
          const relevant = matchesLens(item.roles, lens);
          return (
            <motion.li
              key={item.role + item.org}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`relative pl-8 transition-opacity ${relevant ? '' : 'opacity-50'}`}
            >
              <span className="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full border-2 border-black dark:border-white bg-bg-light dark:bg-bg-dark" />
              <div className={`grid gap-6 ${item.shot ? 'lg:grid-cols-[1fr_420px]' : ''}`}>
                <div>
                  <p className="font-mono text-xs text-gray-500">{item.period}</p>
                  <h3 className="mt-1 text-2xl font-bold tracking-tight">{item.role}</h3>
                  <p className="text-gray-500 flex items-center gap-2">
                    {item.org}
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-black dark:text-white font-semibold hover:underline">
                        {item.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} <ArrowUpRight size={14} />
                      </a>
                    )}
                  </p>
                  <ul className="mt-4 space-y-2.5 max-w-2xl">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-3 text-gray-700 dark:text-gray-300 leading-relaxed">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                {item.shot && (
                  <button onClick={() => actions.openPreview(item.org, item.link)} className="group block text-left" aria-label={`Preview ${item.org} website`}>
                    <BrowserFrame url={item.link} height={240}>
                      <img src={item.shot} alt={`${item.org} website`} loading="lazy" className="scroll-shot is-tall w-full" />
                      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-black/80 text-white px-4 py-2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        <MonitorPlay size={14} /> Visit live site
                      </span>
                    </BrowserFrame>
                  </button>
                )}
              </div>
            </motion.li>
          );
        })}

        <li className="relative pl-8">
          <span className="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full bg-black dark:bg-white" />
          <p className="font-mono text-xs text-gray-500">{profile.education.period}</p>
          <h3 className="mt-1 text-2xl font-bold tracking-tight flex items-center gap-2">
            <GraduationCap size={22} /> {profile.education.degree}
          </h3>
          <p className="text-gray-500">{profile.education.school} · CGPA <span className="font-semibold text-black dark:text-white">{profile.education.cgpa}/10</span></p>
        </li>
      </ol>
    </section>
  );
};

export default Experience;
