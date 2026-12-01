import React from 'react';
import { motion } from 'framer-motion';
import { Download, Eye } from 'lucide-react';
import { resumeForLens, resumes, roles } from '../data/content';
import { useLens } from '../lib/lens';
import SectionHeading from './SectionHeading';

const Resume = () => {
  const { lens } = useLens();
  const recommended = resumeForLens(lens);
  const role = roles.find((r) => r.id === lens);
  // Recommended resume first, the rest in their usual order.
  const ordered = [recommended, ...resumes.filter((r) => r.id !== recommended.id)];

  return (
    <section id="resume" className="section-padding">
      <SectionHeading eyebrow="One page each · PDF" white="Download my" gray="resume">
        A tailored resume for each kind of role.{' '}
        {lens === 'all' ? 'Pick the one that matches your opening.' : `Recommended for ${role.label}: “${recommended.title}”.`}
      </SectionHeading>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {ordered.map((r, i) => {
          const isRecommended = r.id === recommended.id;
          return (
            <motion.article
              key={r.id}
              layout
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`group card p-3 flex flex-col ${isRecommended ? 'ring-2 ring-black dark:ring-white' : ''}`}
            >
              <a href={r.file} target="_blank" rel="noreferrer" className="relative block overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-white aspect-[8.5/7]" aria-label={`View ${r.title} resume`}>
                <img src={r.thumb} alt={`${r.title} resume, first page`} loading="lazy"
                     className="w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                {isRecommended && (
                  <span className="absolute top-2 left-2 rounded-full bg-black text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                    {i === 0 && lens !== 'all' ? 'Recommended' : 'Start here'}
                  </span>
                )}
              </a>
              <div className="px-1 pt-4 flex-1 flex flex-col">
                <h3 className="font-bold tracking-tight">{r.title}</h3>
                <p className="text-sm text-gray-500 mt-0.5">{r.bestFor}</p>
                <div className="mt-auto pt-4 flex gap-2">
                  <a href={r.file} download className={`${isRecommended ? 'btn-primary' : 'btn-ghost'} !px-4 !py-2 text-xs flex-1 justify-center`}>
                    <Download size={14} /> Download
                  </a>
                  <a href={r.file} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2 text-xs" aria-label={`View ${r.title} resume`}>
                    <Eye size={14} />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Resume;
