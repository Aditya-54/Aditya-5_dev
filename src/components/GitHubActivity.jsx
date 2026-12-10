import React, { useEffect, useState } from 'react';
import { ArrowUpRight, GitCommitHorizontal, Star } from 'lucide-react';
import { profile } from '../data/content';
import SectionHeading from './SectionHeading';

const CACHE_KEY = 'gh-activity-v1';
const LANG_COLORS = {
  Java: '#b07219', Python: '#3572A5', TypeScript: '#3178c6', JavaScript: '#f1e05a',
  'Jupyter Notebook': '#DA5B0B', 'C++': '#f34b7d', HTML: '#e34c26', CSS: '#563d7c',
};

function timeAgo(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  return months < 12 ? `${months} mo ago` : `${Math.floor(months / 12)} yr ago`;
}

/** Live data from the public GitHub API, cached per session to stay well under rate limits. */
function useGitHub() {
  const [state, setState] = useState({ status: 'loading' });
  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (cached) { setState({ status: 'ok', repos: cached }); return undefined; }
    } catch { /* ignore */ }

    fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((data) => {
        const repos = data
          .filter((r) => !r.fork && r.name !== profile.githubUser)
          .map(({ name, html_url, language, stargazers_count, pushed_at, description }) => ({ name, html_url, language, stargazers_count, pushed_at, description }));
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(repos)); } catch { /* ignore */ }
        if (!cancelled) setState({ status: 'ok', repos });
      })
      .catch(() => !cancelled && setState({ status: 'error' }));
    return () => { cancelled = true; };
  }, []);
  return state;
}

const GitHubActivity = () => {
  const gh = useGitHub();

  let body;
  if (gh.status === 'loading') {
    body = <div className="h-48 card animate-pulse" />;
  } else if (gh.status === 'error') {
    body = (
      <p className="card p-6 text-gray-500">
        GitHub's API is rate-limiting right now, so <a className="underline font-semibold text-black dark:text-white" href={profile.github} target="_blank" rel="noreferrer">see my profile directly</a>.
      </p>
    );
  } else {
    const { repos } = gh;
    const stars = repos.reduce((s, r) => s + r.stargazers_count, 0);
    const langCounts = repos.reduce((m, r) => (r.language ? { ...m, [r.language]: (m[r.language] || 0) + 1 } : m), {});
    const langs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
    const totalWithLang = langs.reduce((s, [, n]) => s + n, 0);
    const recent = repos.slice(0, 6);

    body = (
      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6 items-stretch">
        <div className="card p-6 flex flex-col justify-between">
          <div>
            <div className="grid grid-cols-2 gap-4">
              <div><div className="text-4xl font-black">{repos.length}</div><div className="text-sm text-gray-500">public repos</div></div>
              <div><div className="text-4xl font-black flex items-center gap-1">{stars}<Star size={22} className="fill-current" /></div><div className="text-sm text-gray-500">stars earned</div></div>
            </div>
            <h3 className="eyebrow mt-7 mb-3">Languages by repo</h3>
            <div className="flex h-2.5 rounded-full overflow-hidden" role="img" aria-label="Language breakdown">
              {langs.map(([l, n]) => (
                <span key={l} style={{ width: `${(n / totalWithLang) * 100}%`, background: LANG_COLORS[l] || '#888' }} title={`${l}: ${n}`} />
              ))}
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {langs.slice(0, 8).map(([l, n]) => (
                <li key={l} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: LANG_COLORS[l] || '#888' }} />
                  <span className="truncate">{l}</span>
                  <span className="ml-auto text-gray-500 tabular-nums">{n}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 pt-4 border-t border-dashed border-gray-200 dark:border-white/10 flex items-center justify-between text-xs text-gray-500">
            <span>500+ contributions logged</span>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-black dark:text-white hover:underline underline-offset-4">
              @{profile.githubUser} <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="card p-2">
          <h3 className="eyebrow px-4 pt-4 pb-2">Recently pushed</h3>
          <ul>
            {recent.map((r) => (
              <li key={r.name}>
                <a href={r.html_url} target="_blank" rel="noreferrer" className="group flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-black/[0.04] dark:hover:bg-white/[0.05]">
                  <GitCommitHorizontal size={18} className="text-gray-400 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold truncate group-hover:underline underline-offset-4">{r.name}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-2">
                      {r.language && <><span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[r.language] || '#888' }} />{r.language} ·</>}
                      pushed {timeAgo(r.pushed_at)}
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <section id="github" className="section-padding">
      <SectionHeading eyebrow="Live from the GitHub API" white="Always" gray="shipping" />
      {body}
    </section>
  );
};

export default GitHubActivity;
