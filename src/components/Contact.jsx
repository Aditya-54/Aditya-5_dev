import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { profile } from '../data/content';

const Contact = ({ actions }) => {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      actions.notify('Email copied');
    } catch {
      actions.notify(profile.email);
    }
  };

  const links = [
    { label: 'LinkedIn', value: 'Aditya Sharma', href: profile.linkedin, Icon: Linkedin },
    { label: 'GitHub', value: profile.githubUser, href: profile.github, Icon: Github },
    { label: 'X / Twitter', value: profile.xHandle, href: profile.x, Icon: Twitter },
  ];

  return (
    <section id="contact" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl bg-black text-white dark:bg-white dark:text-black p-8 sm:p-12 md:p-16 overflow-hidden relative"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] opacity-60 mb-6">Contact</p>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95]">
          Let’s build<br /><span className="opacity-40">something.</span>
        </h2>
        <p className="mt-6 max-w-xl text-lg opacity-70">
          Final-year CS student open to internships &amp; full-time AI, backend, and full-stack roles. My inbox is open.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn bg-white text-black dark:bg-black dark:text-white hover:opacity-85">
            <Mail size={16} /> {profile.email}
          </a>
          <button onClick={copy} className="btn border border-white/25 dark:border-black/25 hover:bg-white/10 dark:hover:bg-black/10">
            <Copy size={16} /> Copy email
          </button>
        </div>

        <div className="mt-12 grid sm:grid-cols-3 gap-3">
          {links.map(({ label, value, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer"
               className="group flex items-center gap-3 rounded-2xl border border-white/15 dark:border-black/15 p-4 hover:bg-white/10 dark:hover:bg-black/5 transition-colors">
              <Icon size={20} />
              <div className="min-w-0">
                <div className="text-xs opacity-60">{label}</div>
                <div className="font-semibold truncate">{value}</div>
              </div>
              <ArrowUpRight size={16} className="ml-auto opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
