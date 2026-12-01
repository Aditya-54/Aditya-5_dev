import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Search, X } from 'lucide-react';
import { categoryMeta, projects, roles } from '../data/content';
import { matchesLens, useLens } from '../lib/lens';
import BrowserFrame from './BrowserFrame';
import Cover from './Cover';
import SectionHeading from './SectionHeading';

const ProjectCard = ({ project, actions, big }) => {
  const meta = categoryMeta[project.category];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className={`group card p-3 min-w-0 flex flex-col hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] transition-[transform,box-shadow] duration-300 ${big ? 'md:col-span-2' : ''}`}
    >
      <button onClick={() => actions.openProject(project)} className="block text-left" aria-label={`Open ${project.title} case study`}>
        {project.shot ? (
          <BrowserFrame url={project.live} height={big ? 280 : 200}>
            <img src={project.shot} alt={`${project.title} screenshot`} loading="lazy"
                 className={`scroll-shot w-full object-cover object-top ${project.tallShot ? 'is-tall' : 'h-full'}`} />
          </BrowserFrame>
        ) : (
          <Cover project={project} height={big ? 312 : 232} />
        )}
      </button>

      <div className="px-2 pt-4 pb-1 flex-1 flex flex-col">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-gray-500">
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: `hsl(${meta.hue} 80% 55%)` }} />
          {meta.label}
          {project.live && <span className="ml-auto inline-flex items-center gap-1.5 normal-case tracking-normal text-emerald-600 dark:text-emerald-400"><span className="live-dot" /> Live</span>}
        </div>
        <button onClick={() => actions.openProject(project)} className="text-left mt-2">
          <h3 className={`${big ? 'text-2xl' : 'text-xl'} font-bold tracking-tight group-hover:underline underline-offset-4 decoration-2`}>{project.title}</h3>
          <p className="text-sm text-gray-500">{project.subtitle}</p>
        </button>
        <p className={`mt-3 text-sm text-gray-600 dark:text-gray-400 ${big ? '' : 'line-clamp-3'}`}>{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, big ? 8 : 4).map((t) => <span key={t} className="chip">{t}</span>)}
          {!big && project.tech.length > 4 && <span className="chip">+{project.tech.length - 4}</span>}
        </div>
        <div className="mt-auto pt-5 flex items-center gap-2">
          <button onClick={() => actions.openProject(project)} className="text-sm font-semibold hover:opacity-70">Read case study →</button>
          <div className="ml-auto flex gap-1">
            <a href={project.repo} target="_blank" rel="noreferrer" className="grid place-items-center w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10" aria-label={`${project.title} on GitHub`}>
              <Github size={16} />
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" className="grid place-items-center w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10" aria-label={`Open ${project.title} live site`}>
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = ({ actions }) => {
  const { lens, setLens } = useLens();
  const [query, setQuery] = useState('');
  const role = roles.find((r) => r.id === lens);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => matchesLens(p.roles, lens))
      .filter((p) => !q || [p.title, p.subtitle, p.summary, ...p.tech].join(' ').toLowerCase().includes(q))
      .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  }, [lens, query]);

  return (
    <section id="work" className="section-padding">
      <SectionHeading eyebrow={lens === 'all' ? 'Selected work' : `Filtered for ${role.label}`} white="My" gray="Projects">
        {visible.length} projects{lens !== 'all' ? ` relevant to ${role.label}` : ''}. Click any card for the full case study.
      </SectionHeading>

      <div className="flex flex-col sm:flex-row gap-3 sm:items-center mb-8">
        <label className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or tech: Spring, YOLO, Redis…"
            className="w-full rounded-full border border-gray-300 dark:border-white/15 bg-transparent pl-10 pr-10 py-2.5 text-sm placeholder:text-gray-400 focus:outline-none focus:border-black dark:focus:border-white"
          />
          {query && (
            <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black dark:hover:text-white" aria-label="Clear search">
              <X size={16} />
            </button>
          )}
        </label>
        <div className="flex gap-1.5 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          {roles.map((r) => (
            <button
              key={r.id}
              onClick={() => setLens(r.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                lens === r.id ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-500 hover:text-black dark:hover:text-white'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 grid-flow-row-dense gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <ProjectCard key={p.id} project={p} actions={actions} big={p.featured && i < 2 && !query} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="text-center text-gray-500 py-16">
          Nothing matches “{query}”. <button onClick={() => setQuery('')} className="underline">Clear search</button>
        </p>
      )}
    </section>
  );
};

export default Projects;
