import React from 'react';
import { motion } from 'framer-motion';
import { roles, skillGroups } from '../data/content';
import { useLens } from '../lib/lens';
import SectionHeading from './SectionHeading';

const GROUP_DOTS = {
  Backend: '#3b82f6',
  Frontend: '#10b981',
  'Data & Infra': '#f59e0b',
  'GenAI & Agents': '#8b5cf6',
  Languages: '#ec4899',
  'ML & Vision': '#06b6d4',
  Fundamentals: '#64748b',
  'Java ecosystem': '#f97316',
};

const Skills = () => {
  const { lens } = useLens();
  const role = roles.find((r) => r.id === lens);
  // Relevant groups first while keeping all groups visible in an editorial ledger.
  const groups = [...skillGroups].sort(
    (a, b) => Number(lens !== 'all' && b.roles.includes(lens)) - Number(lens !== 'all' && a.roles.includes(lens)),
  );

  return (
    <section id="skills" className="section-padding">
      <SectionHeading eyebrow={lens === 'all' ? 'Toolbox' : `Highlighted for ${role.label}`} white="Tech" gray="stack" />

      <div className="card divide-y divide-dashed divide-gray-200 dark:divide-white/10 overflow-hidden">
        {groups.map((g) => {
          const on = lens === 'all' || g.roles.includes(lens);
          const dotColor = GROUP_DOTS[g.title] || '#6b7280';
          return (
            <motion.div
              layout
              key={g.title}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className={`grid sm:grid-cols-[200px_1fr] items-baseline gap-y-2.5 gap-x-6 px-5 sm:px-7 py-4 transition-opacity duration-300 ${
                on ? '' : 'opacity-35'
              }`}
            >
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 flex items-center gap-2 shrink-0">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: on && lens !== 'all' ? '#10b981' : dotColor }}
                />
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-gray-200/80 dark:border-white/[0.08] bg-gray-50/90 dark:bg-white/[0.03] px-2.5 py-1 text-xs sm:text-[13px] font-medium text-gray-800 dark:text-gray-200"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
