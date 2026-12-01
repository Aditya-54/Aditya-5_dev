import React from 'react';
import { ArrowUpRight, Award, Github } from 'lucide-react';
import { archive, certifications } from '../data/content';

const MoreWork = () => (
  <section className="section-padding !pt-0">
    <div className="grid lg:grid-cols-[1.6fr_1fr] gap-6">
      <div className="card p-6">
        <h3 className="eyebrow mb-4">More builds & early work</h3>
        <ul className="divide-y divide-gray-200 dark:divide-white/10">
          {archive.map((a) => (
            <li key={a.title} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <span className="font-semibold">{a.title}</span>
                <span className="text-gray-500 text-sm"> · {a.note}</span>
              </div>
              {a.live && (
                <a href={a.live} target="_blank" rel="noreferrer" className="chip hover:border-black dark:hover:border-white" aria-label={`${a.title} live`}>
                  <span className="live-dot mr-1.5" /> Live
                </a>
              )}
              <a href={a.repo} target="_blank" rel="noreferrer" className="grid place-items-center w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10" aria-label={`${a.title} code`}>
                <Github size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="card p-6">
        <h3 className="eyebrow mb-4">Certifications</h3>
        <ul className="space-y-3">
          {certifications.map((c) => (
            <li key={c.name}>
              <a href={c.url} target="_blank" rel="noreferrer" className="group flex gap-3 rounded-xl p-3 -mx-3 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]">
                <Award size={18} className="mt-0.5 shrink-0" />
                <div className="flex-1">
                  <div className="font-semibold leading-snug group-hover:underline underline-offset-4">{c.name}</div>
                  <div className="text-sm text-gray-500">{c.by} · verify credential</div>
                </div>
                <ArrowUpRight size={15} className="text-gray-400" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default MoreWork;
