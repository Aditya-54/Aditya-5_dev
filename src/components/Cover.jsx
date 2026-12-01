import React from 'react';
import { categoryMeta } from '../data/content';

/**
 * Generated cover art for projects without a deployed site: a dark "blueprint" panel tinted by
 * category, showing the project's headline metric and a pseudo-terminal of its stack.
 */
const Cover = ({ project, height = 220 }) => {
  const hue = categoryMeta[project.category]?.hue ?? 220;
  const accent = `hsl(${hue} 90% 65%)`;
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-[#0a0a0a] text-white"
      style={{ height }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 90% at 100% 0%, hsl(${hue} 80% 45% / 0.35), transparent 55%),
                       radial-gradient(90% 70% at 0% 100%, hsl(${hue} 70% 30% / 0.25), transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.12] transition-transform duration-700 group-hover:scale-110"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at 70% 30%, black 20%, transparent 75%)',
        }}
      />
      <div className="relative h-full flex flex-col justify-between p-5">
        <div className="font-mono text-[11px] leading-5 text-white/55 min-w-0">
          <div><span style={{ color: accent }}>$</span> {project.id} --stack</div>
          <div className="truncate">{project.tech.slice(0, 4).join(' · ')}</div>
        </div>
        <div>
          <div className="text-4xl md:text-5xl font-black tracking-tighter transition-transform duration-500 group-hover:-translate-y-1" style={{ color: accent }}>
            {project.metric.value}
          </div>
          <div className="text-xs uppercase tracking-[0.2em] text-white/60 mt-1">{project.metric.label}</div>
        </div>
      </div>
    </div>
  );
};

export default Cover;
