import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Loader2, Monitor, RotateCw, Smartphone, X } from 'lucide-react';
import Modal from './Modal';

/**
 * Loads the real deployed site in an iframe, so visitors can click around without leaving.
 * Free-tier hosts (Render) can take a while to wake, so there is a loading state and a
 * "open in new tab" escape hatch.
 */
const PreviewModal = ({ preview, onClose }) => {
  const [device, setDevice] = useState('desktop');
  const [loading, setLoading] = useState(true);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (preview) {
      setLoading(true);
      setDevice('desktop');
    }
  }, [preview]);

  const reload = () => {
    setLoading(true);
    setNonce((n) => n + 1);
  };

  return (
    <Modal open={!!preview} onClose={onClose} label={preview ? `Live preview of ${preview.title}` : ''} className="max-w-6xl h-[92vh] sm:h-[86vh] flex flex-col">
      {preview && (
        <>
          <div className="flex items-center gap-2 px-3 sm:px-4 h-14 border-b border-gray-200 dark:border-white/10 shrink-0">
            <span className="live-dot" />
            <div className="min-w-0">
              <p className="text-sm font-bold truncate">{preview.title}</p>
              <p className="text-[11px] font-mono text-gray-500 truncate">{preview.url.replace(/^https?:\/\//, '')}</p>
            </div>
            <div className="ml-auto flex items-center gap-1">
              <div className="hidden sm:flex rounded-full border border-gray-200 dark:border-white/10 p-0.5 mr-1">
                {[['desktop', Monitor], ['mobile', Smartphone]].map(([id, Icon]) => (
                  <button
                    key={id}
                    onClick={() => setDevice(id)}
                    className={`grid place-items-center w-8 h-7 rounded-full ${device === id ? 'bg-black text-white dark:bg-white dark:text-black' : 'text-gray-500'}`}
                    aria-label={`${id} view`}
                    aria-pressed={device === id}
                  >
                    <Icon size={14} />
                  </button>
                ))}
              </div>
              <button onClick={reload} className="grid place-items-center w-9 h-9 rounded-full hover:bg-black/5 dark:hover:bg-white/10" aria-label="Reload">
                <RotateCw size={15} />
              </button>
              <a href={preview.url} target="_blank" rel="noreferrer" className="hidden sm:inline-flex btn-ghost !py-1.5 !px-3 text-xs">
                Open site <ArrowUpRight size={14} />
              </a>
              <button onClick={onClose} className="grid place-items-center w-9 h-9 rounded-full hover:bg-black/5 dark:hover:bg-white/10" aria-label="Close preview">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-0 bg-gray-100 dark:bg-[#050505] flex justify-center overflow-auto rounded-b-2xl">
            {loading && (
              <div className="absolute inset-0 grid place-items-center text-sm text-gray-500 pointer-events-none">
                <div className="flex flex-col items-center gap-3 text-center px-6">
                  <Loader2 className="animate-spin" size={22} />
                  Loading the live site…
                  <span className="text-xs">Free-tier servers can take up to a minute to wake up.</span>
                </div>
              </div>
            )}
            <iframe
              key={`${preview.url}-${nonce}`}
              src={preview.url}
              title={`${preview.title} live site`}
              onLoad={() => setLoading(false)}
              className={`bg-white transition-[width] duration-300 ${device === 'mobile' ? 'w-[390px] my-4 rounded-[28px] border-[10px] border-black shadow-2xl' : 'w-full'} h-full`}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </>
      )}
    </Modal>
  );
};

export default PreviewModal;
