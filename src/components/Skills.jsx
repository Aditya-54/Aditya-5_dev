import React from 'react';
import { motion } from 'framer-motion';
import { roles, skillGroups } from '../data/content';
import { useLens } from '../lib/lens';
import SectionHeading from './SectionHeading';

const Skills = () => {
  const { lens } = useLens();
  const role = roles.find((r) => r.id === lens);
  // Relevant groups first, everything else stays visible but quieter.
  const groups = [...skillGroups].sort(
    (a, b) => Number(lens !== 'all' && b.roles.includes(lens)) - Number(lens !== 'all' && a.roles.includes(lens)),
  );

  return (
    <section id="skills" className="section-padding">
      <SectionHeading eyebrow={lens === 'all' ? 'Toolbox' : `Highlighted for ${role.label}`} white="Tech" gray="stack" />
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((g) => {
          const on = lens === 'all' || g.roles.includes(lens);
          return (
            <motion.div
              layout
              key={g.title}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className={`card p-5 transition-opacity duration-300 ${on ? '' : 'opacity-35'}`}
            >
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] mb-4 flex items-center gap-2">
                {on && lens !== 'all' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                {g.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <span key={s} className="rounded-lg bg-gray-100 dark:bg-white/[0.06] px-2.5 py-1.5 text-sm font-medium">
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Skills;
