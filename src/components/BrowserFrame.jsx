import React from 'react';

/** A minimal browser window used around screenshots and live iframes. */
const BrowserFrame = ({ url, children, className = '', height = 260 }) => {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  return (
    <div className={`overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-[#111] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)] ${className}`}>
      <div className="flex items-center gap-3 px-3 h-8 border-b border-gray-200 dark:border-white/10 bg-white dark:bg-[#151515]">
        <div className="flex gap-1.5" aria-hidden>
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        {host && (
          <div className="flex-1 min-w-0 truncate rounded-md bg-gray-100 dark:bg-white/5 px-2 py-0.5 text-[10px] font-mono text-gray-500 text-center">
            {host}
          </div>
        )}
      </div>
      <div className="relative overflow-hidden" style={{ height, '--frame-h': `${height}px` }}>
        {children}
      </div>
    </div>
  );
};

export default BrowserFrame;
