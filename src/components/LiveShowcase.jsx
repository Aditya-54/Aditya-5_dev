import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, MonitorPlay } from 'lucide-react';
import { experience, projects } from '../data/content';
import { matchesLens, useLens } from '../lib/lens';
import BrowserFrame from './BrowserFrame';
import SectionHeading from './SectionHeading';

const retention = experience[0];

// Everything that is actually deployed, plus the Retention Marketers business site.
const liveItems = [
  ...projects.filter((p) => p.live).map((p) => ({
    key: p.id, title: p.title, subtitle: p.subtitle, url: p.live, shot: p.shot, tall: p.tallShot,
    repo: p.repo, roles: p.roles, tech: p.tech.slice(0, 4), project: p,
  })),
  {
    key: 'retention', title: 'Retention Marketers', subtitle: 'Customer-reactivation SaaS & WhatsApp workflows', url: retention.link,
    shot: retention.shot, tall: true, roles: ['fullstack', 'ai'], tech: ['Meta Cloud API', 'WhatsApp', 'Full-Stack Web'],
  },
];

const LiveShowcase = ({ actions }) => {
  const { lens } = useLens();
  // Relevant deployments first; nothing is hidden, since live work is always worth seeing.
  const items = [...liveItems].sort((a, b) => Number(matchesLens(b.roles, lens)) - Number(matchesLens(a.roles, lens)));

  return (
    <section id="live" className="section-padding">
      <SectionHeading eyebrow={`${liveItems.length} sites running right now`} white="Live in" gray="production">
        Not just repos: these are deployed. Hover a window to scroll the page, or open an interactive preview without leaving this site.
      </SectionHeading>

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item, i) => {
          const relevant = matchesLens(item.roles, lens);
          return (
            <motion.article
              key={item.key}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className={`group card p-3 min-w-0 transition-opacity ${relevant ? '' : 'opacity-45 hover:opacity-100'}`}
            >
              <button
                onClick={() => actions.openPreview(item.title, item.url)}
                className="block w-full text-left"
                aria-label={`Open live preview of ${item.title}`}
              >
                <BrowserFrame url={item.url} height={270}>
                  <img
                    src={item.shot}
                    alt={`${item.title} homepage`}
                    loading="lazy"
                    className={`scroll-shot w-full object-cover object-top ${item.tall ? 'is-tall' : 'h-full'}`}
                  />
                  <div className="absolute inset-0 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-2 rounded-full bg-black/80 text-white backdrop-blur px-4 py-2 text-xs font-semibold">
                      <MonitorPlay size={14} /> Try it live
                    </span>
                  </div>
                </BrowserFrame>
              </button>

              <div className="px-2 pt-4 pb-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold tracking-tight flex items-center gap-2">
                      <span className="live-dot shrink-0" /> {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">{item.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {item.repo && (
                      <a href={item.repo} target="_blank" rel="noreferrer" className="grid place-items-center w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10" aria-label={`${item.title} source code`}>
                        <Github size={16} />
                      </a>
                    )}
                    <a href={item.url} target="_blank" rel="noreferrer" className="grid place-items-center w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10" aria-label={`Open ${item.title} in a new tab`}>
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tech.map((t) => <span key={t} className="chip">{t}</span>)}
                  {item.project && (
                    <button onClick={() => actions.openProject(item.project)} className="chip hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white">
                      Case study →
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default LiveShowcase;
