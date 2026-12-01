import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { roles } from '../data/content';

const LensContext = createContext(null);
const VALID = new Set(roles.map((r) => r.id));

function readLensFromUrl() {
  const value = new URLSearchParams(window.location.search).get('for');
  return VALID.has(value) ? value : 'all';
}

/**
 * The "role lens": which kind of role the visitor is hiring for. It is stored in the URL
 * (?for=backend), so a tailored view can be shared as a link.
 */
export function LensProvider({ children }) {
  const [lens, setLensState] = useState(readLensFromUrl);

  const setLens = useCallback((id) => {
    if (!VALID.has(id)) return;
    setLensState(id);
    const url = new URL(window.location.href);
    if (id === 'all') url.searchParams.delete('for');
    else url.searchParams.set('for', id);
    window.history.replaceState(null, '', url);
  }, []);

  useEffect(() => {
    const onPop = () => setLensState(readLensFromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return <LensContext.Provider value={{ lens, setLens }}>{children}</LensContext.Provider>;
}

export function useLens() {
  return useContext(LensContext);
}

export const matchesLens = (itemRoles, lens) => lens === 'all' || itemRoles.includes(lens);
