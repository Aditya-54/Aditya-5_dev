import React from 'react';
import { ArrowUpRight, Award, Code2, Github, Trophy } from 'lucide-react';
import { archive, certifications } from '../data/content';

const profiles = [
  {
    platform: 'LeetCode',
    stat: '1700+',
    detail: '400+ solved · Top 10%',
    url: 'https://leetcode.com/',
  },
  {
    platform: 'CodeChef',
    stat: '3★',
    detail: 'Max rating 1600+',
    url: 'https://www.codechef.com/',
  },
  {
    platform: 'ICETTACS 2026',
    stat: '76.88 ROUGE-L',
    detail: 'Peer-reviewed NLP paper (1,910% vs Lead-1)',
    url: 'https://github.com/Aditya-54',
  },
];

const MoreWork = () => (
  <section className="section-padding">
    <div className="grid lg:grid-cols-[1.55fr_1fr] gap-6 items-start">
      <div className="card p-6">
        <h3 className="eyebrow mb-4">More builds & early work</h3>
        <ul className="divide-y divide-gray-200 dark:divide-white/10">
          {archive.map((a) => (
            <li key={a.title} className="flex items-center gap-3 py-2.5">
              <div className="min-w-0 flex-1">
                <span className="font-semibold text-sm sm:text-base">{a.title}</span>
                <span className="text-gray-500 text-xs sm:text-sm"> · {a.note}</span>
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

      <div className="space-y-6">
        <div className="card p-6">
          <h3 className="eyebrow mb-4 flex items-center gap-2">
            <Trophy size={13} /> Problem solving &amp; research
          </h3>
          <ul className="divide-y divide-dashed divide-gray-200 dark:divide-white/10">
            {profiles.map((p) => (
              <li key={p.platform} className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold text-sm flex items-center gap-1.5">
                    <Code2 size={14} className="text-gray-400 shrink-0" />
                    {p.platform}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5 truncate">{p.detail}</div>
                </div>
                <span className="shrink-0 font-bold text-sm tabular-nums rounded-lg bg-gray-100 dark:bg-white/[0.06] px-2.5 py-1">
                  {p.stat}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-6">
          <h3 className="eyebrow mb-4">Certifications</h3>
          <ul className="space-y-2.5">
            {certifications.map((c) => (
              <li key={c.name}>
                <a href={c.url} target="_blank" rel="noreferrer" className="group flex gap-3 rounded-xl p-2.5 -mx-2.5 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]">
                  <Award size={17} className="mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm leading-snug group-hover:underline underline-offset-4">{c.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{c.by} · verify credential</div>
                  </div>
                  <ArrowUpRight size={15} className="text-gray-400 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default MoreWork;
