import React from 'react';
import { categoryMeta } from '../data/content';

/**
 * Generated architectural cover panel for projects without a deployed screenshot,
 * tinted subtly by category with stack metadata and headline metric.
 */
const Cover = ({ project, height = 196 }) => {
  const hue = categoryMeta[project.category]?.hue ?? 220;
  const accent = `hsl(${hue} 85% 68%)`;
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-gray-200/80 dark:border-white/10 bg-[#0b0c0f] text-white"
      style={{ height }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(110% 85% at 100% 0%, hsl(${hue} 78% 42% / 0.28), transparent 58%),
                       radial-gradient(85% 70% at 0% 100%, hsl(${hue} 65% 28% / 0.22), transparent 62%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.09] transition-transform duration-700 group-hover:scale-105"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.75) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          maskImage: 'radial-gradient(ellipse at 75% 30%, black 25%, transparent 78%)',
        }}
      />
      <div className="relative h-full flex flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 min-w-0">
          <div className="font-mono text-[11px] text-white/65 truncate">
            <span style={{ color: accent }}>$</span> {project.id} <span className="text-white/35">·</span> {project.tech.slice(0, 3).join(' · ')}
          </div>
          <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-white/60">
            {project.year}
          </span>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div
              className="text-3xl sm:text-4xl font-black tracking-tighter transition-transform duration-300 group-hover:-translate-y-0.5"
              style={{ color: accent }}
            >
              {project.metric.value}
            </div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/65 mt-0.5 truncate">
              {project.metric.label}
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1 font-mono text-[10px] text-white/40">
            {project.languages.slice(0, 2).join(' / ')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cover;
