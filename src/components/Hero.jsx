import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Download, Github, Link2, Linkedin, MapPin } from 'lucide-react';
import { profile, resumeForLens, roles, stats } from '../data/content';
import { useLens } from '../lib/lens';

const Hero = ({ actions }) => {
  const { lens, setLens } = useLens();
  const current = roles.find((r) => r.id === lens);
  const resume = resumeForLens(lens);

  const shareView = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      actions.notify(lens === 'all' ? 'Link copied' : `Link to the "${current.label}" view copied`);
    } catch {
      actions.notify('Copy the URL from the address bar');
    }
  };

  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-16 overflow-hidden">
      {/* soft spotlight */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gradient-to-b from-black/[0.04] dark:from-white/[0.07] to-transparent blur-3xl" />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-white/15 px-3 py-1 text-xs font-medium">
              <span className="live-dot" /> Open to opportunities
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-light dark:text-gray-500">
              <MapPin size={13} /> {profile.location} · B.Tech CSE ’27
            </span>
          </div>

          <h1 className="text-[3.4rem] leading-[0.9] sm:text-7xl md:text-8xl lg:text-[9.5rem] font-black tracking-tighter">
            Aditya <span className="text-muted-light dark:text-[#3a3a3a]">Sharma</span>
          </h1>

          <div className="mt-8 min-h-[4.5rem] md:min-h-[5.5rem] max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.p
                key={lens}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="text-xl md:text-3xl font-light leading-snug text-gray-600 dark:text-gray-400"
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
          className="mt-10"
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
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a href="#work" className="btn-primary">
            See the work <ArrowDown size={16} />
          </a>
          <a href={resume.file} download className="btn-ghost">
            <Download size={16} /> {lens === 'all' ? 'Download resume' : `${resume.title} resume`}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <Github size={16} /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
            <Linkedin size={16} /> LinkedIn
          </a>
        </motion.div>

        {/* Stats */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-5 border-t border-gray-200 dark:border-white/10"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`pt-6 pb-2 pr-4 ${i > 0 ? 'md:border-l md:pl-6' : ''} ${i % 2 === 1 ? 'border-l pl-4 md:pl-6' : ''} border-gray-200 dark:border-white/10`}
            >
              <dd className="text-3xl md:text-4xl font-black tracking-tight">{s.value}</dd>
              <dt className="mt-1 text-sm font-semibold">{s.label}</dt>
              <p className="text-xs text-muted-light dark:text-gray-500 mt-0.5">{s.note}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
