import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, Download, FolderGit2, Hash, MonitorPlay, Moon, Search, SlidersHorizontal } from 'lucide-react';
import { profile, projects, resumes, roles } from '../data/content';

function downloadFile(url) {
  const a = document.createElement('a');
  a.href = url;
  a.download = '';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
import { useLens } from '../lib/lens';
import Modal from './Modal';
import { sections } from './Navbar';

/** Ctrl/Cmd+K: jump to any section, open any project, switch role focus, toggle theme. */
const CommandPalette = ({ open, onClose, actions }) => {
  const { setLens } = useLens();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  const commands = useMemo(() => {
    const go = (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    return [
      ...sections.map((s) => ({ id: `go-${s.id}`, group: 'Go to', label: s.label, Icon: Hash, run: go(s.id) })),
      ...projects.map((p) => ({ id: `p-${p.id}`, group: 'Projects', label: p.title, hint: p.subtitle, Icon: FolderGit2, run: () => actions.openProject(p), keywords: p.tech.join(' ') })),
      ...projects.filter((p) => p.live).map((p) => ({ id: `l-${p.id}`, group: 'Live preview', label: `Preview ${p.title}`, Icon: MonitorPlay, run: () => actions.openPreview(p.title, p.live) })),
      ...roles.map((r) => ({ id: `r-${r.id}`, group: 'Tailor page for', label: r.label, Icon: SlidersHorizontal, run: () => { setLens(r.id); go('work')(); } })),
      ...resumes.map((r) => ({ id: `cv-${r.id}`, group: 'Download resume', label: `${r.title} resume`, hint: r.bestFor, Icon: Download, keywords: 'cv pdf resume', run: () => downloadFile(r.file) })),
      { id: 'theme', group: 'Actions', label: 'Toggle dark / light mode', Icon: Moon, run: actions.toggleTheme },
      { id: 'email', group: 'Actions', label: 'Copy email address', hint: profile.email, Icon: Copy, run: () => navigator.clipboard?.writeText(profile.email).then(() => actions.notify('Email copied')) },
    ];
  }, [actions, setLens]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.filter((c) => c.group !== 'Live preview' && c.group !== 'Download resume');
    return commands.filter((c) => [c.label, c.hint, c.keywords, c.group].join(' ').toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => { setIndex(0); }, [query]);
  useEffect(() => { if (open) setQuery(''); }, [open]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [index]);

  const run = (cmd) => {
    onClose();
    setTimeout(cmd.run, 60); // let the palette close before scrolling/opening
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === 'Enter' && results[index]) { e.preventDefault(); run(results[index]); }
  };

  let lastGroup = null;
  return (
    <Modal open={open} onClose={onClose} label="Command palette" className="max-w-xl sm:self-start sm:mt-[12vh]">
      <div className="flex items-center gap-3 px-4 border-b border-gray-200 dark:border-white/10">
        <Search size={18} className="text-gray-400" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Search projects, sections, tech…"
          className="flex-1 bg-transparent py-4 text-base outline-none placeholder:text-gray-400"
          aria-label="Search commands"
        />
        <kbd className="font-mono text-[10px] rounded border border-gray-300 dark:border-white/15 px-1.5 py-0.5 text-gray-500">Esc</kbd>
      </div>
      <ul ref={listRef} className="max-h-[55vh] overflow-y-auto p-2" role="listbox">
        {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-gray-500">No results for “{query}”</li>}
        {results.map((c, i) => {
          const header = c.group !== lastGroup ? c.group : null;
          lastGroup = c.group;
          return (
            <React.Fragment key={c.id}>
              {header && <li className="px-3 pt-3 pb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{header}</li>}
              <li
                data-index={i}
                role="option"
                aria-selected={i === index}
                onMouseMove={() => setIndex(i)}
                onClick={() => run(c)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 cursor-pointer ${i === index ? 'bg-black text-white dark:bg-white dark:text-black' : ''}`}
              >
                <c.Icon size={16} className="shrink-0 opacity-70" />
                <span className="font-medium truncate">{c.label}</span>
                {c.hint && <span className={`text-xs truncate ${i === index ? 'opacity-70' : 'text-gray-500'}`}>{c.hint}</span>}
                <ArrowRight size={14} className={`ml-auto shrink-0 ${i === index ? 'opacity-100' : 'opacity-0'}`} />
              </li>
            </React.Fragment>
          );
        })}
      </ul>
    </Modal>
  );
};

export default CommandPalette;
