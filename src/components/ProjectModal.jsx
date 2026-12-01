import React from 'react';
import { ArrowUpRight, Github, MonitorPlay, X } from 'lucide-react';
import { categoryMeta, roles } from '../data/content';
import BrowserFrame from './BrowserFrame';
import Cover from './Cover';
import Modal from './Modal';

const ProjectModal = ({ project, onClose, actions }) => (
  <Modal open={!!project} onClose={onClose} label={project ? `${project.title} case study` : ''} className="max-w-3xl max-h-[92vh] overflow-y-auto">
    {project && (
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{categoryMeta[project.category].label}</p>
            <h3 className="mt-2 text-3xl sm:text-4xl font-black tracking-tighter">{project.title}</h3>
            <p className="text-gray-500 mt-1">{project.subtitle}</p>
          </div>
          <button onClick={onClose} className="grid place-items-center w-9 h-9 rounded-full hover:bg-black/5 dark:hover:bg-white/10 shrink-0" aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="mt-6">
          {project.shot ? (
            <BrowserFrame url={project.live} height={320}>
              <img src={project.shot} alt={`${project.title} screenshot`} className="w-full object-cover object-top" />
            </BrowserFrame>
          ) : (
            <Cover project={project} height={200} />
          )}
        </div>

        <p className="mt-6 text-lg leading-relaxed">{project.summary}</p>

        <h4 className="eyebrow mt-8 mb-3">What I built</h4>
        <ul className="space-y-3">
          {project.bullets.map((b) => (
            <li key={b} className="flex gap-3 text-gray-700 dark:text-gray-300 leading-relaxed">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-black dark:bg-white shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <h4 className="eyebrow mt-8 mb-3">Stack</h4>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5 items-center text-xs text-gray-500">
          Relevant for:
          {project.roles.map((r) => <span key={r} className="chip">{roles.find((x) => x.id === r)?.label}</span>)}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.live && (
            <button onClick={() => { onClose(); actions.openPreview(project.title, project.live); }} className="btn-primary">
              <MonitorPlay size={16} /> Try it live
            </button>
          )}
          <a href={project.repo} target="_blank" rel="noreferrer" className={project.live ? 'btn-ghost' : 'btn-primary'}>
            <Github size={16} /> Source code
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className="btn-ghost">
              Open site <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    )}
  </Modal>
);

export default ProjectModal;
