import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Link2, Linkedin, MapPin } from 'lucide-react';
import { profile, roles, stats } from '../data/content';
import { useLens } from '../lib/lens';

const Hero = ({ actions }) => {
  const { lens, setLens } = useLens();
  const current = roles.find((r) => r.id === lens);

  const shareView = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      actions.notify(lens === 'all' ? 'Link copied' : `Link to the "${current.label}" view copied`);
    } catch {
      actions.notify('Copy the URL from the address bar');
    }
  };

  return (
    <section id="top" className="relative pt-24 md:pt-28 pb-12 md:pb-14 overflow-hidden">
      {/* soft spotlight */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-b from-black/[0.04] dark:from-white/[0.07] to-transparent blur-3xl" />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-3 py-1 text-xs font-medium">
              <span className="live-dot" /> Open for internships &amp; full-time roles
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-light dark:text-gray-400">
              <MapPin size={13} /> {profile.location} · Final-Year CS Student
            </span>
          </div>

          <h1 className="text-[3.1rem] leading-[0.9] sm:text-7xl md:text-8xl lg:text-[8.25rem] font-black tracking-tighter">
            Aditya <span className="text-muted-light dark:text-[#3a3a3a]">Sharma</span>
          </h1>

          <div className="mt-5 min-h-[3.8rem] md:min-h-[4.5rem] max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.p
                key={lens}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="text-lg md:text-2xl font-light leading-snug text-gray-600 dark:text-gray-400"
              >
                {current.tagline}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Role lens */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-7"
        >
          <div className="flex items-center justify-between gap-4 mb-3">
            <p className="eyebrow">Hiring for · tailor this page</p>
            <button onClick={shareView} className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-black dark:hover:text-white transition-colors">
              <Link2 size={14} /> Share this view
            </button>
          </div>
          <div role="tablist" aria-label="Role focus" className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
            {roles.map((r) => {
              const selected = r.id === lens;
              return (
                <button
                  key={r.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setLens(r.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    selected ? 'text-white dark:text-black' : 'text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white border border-gray-300 dark:border-white/15'
                  }`}
                >
                  {selected && (
                    <motion.span layoutId="lens-pill" className="absolute inset-0 rounded-full bg-black dark:bg-white" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{r.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-7 flex flex-wrap items-center gap-2.5"
        >
          <a href="#work" className="btn-primary">
            See the work <ArrowDown size={16} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <Github size={16} /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
            <Linkedin size={16} /> LinkedIn
          </a>
          <a href="#contact" className="btn-ghost">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-5 border-t border-gray-200 dark:border-white/10"
        >
          {stats.map((s, i) => {
            const isLast = i === stats.length - 1;
            return (
              <div
                key={s.label}
                className={`pt-5 pb-3 pr-4 ${
                  isLast ? 'col-span-2 md:col-span-1 border-t md:border-t-0' : ''
                } ${i >= 2 && !isLast ? 'border-t md:border-t-0' : ''} ${
                  i > 0 ? 'md:border-l md:pl-6' : ''
                } ${i % 2 === 1 && !isLast ? 'border-l pl-4 md:pl-6' : ''} border-gray-200 dark:border-white/10`}
              >
                <dd className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">{s.value}</dd>
                <dt className="mt-1 text-sm font-semibold">{s.label}</dt>
                <p className="text-xs text-muted-light dark:text-gray-500 mt-0.5">{s.note}</p>
              </div>
            );
          })}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
