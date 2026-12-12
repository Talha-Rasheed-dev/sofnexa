import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './lib.js';

const SiteContext = createContext({ settings: {}, legal: [], s: () => '' });

export function SiteProvider({ children }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    api('/site').then(setData).catch(() => setData({ settings: {}, legal: [] }));
  }, []);

  const value = useMemo(() => {
    const settings = (data && data.settings) || {};
    return {
      ready: !!data,
      settings,
      legal: (data && data.legal) || [],
      s: (key, def = '') => (settings[key] !== undefined && settings[key] !== null && settings[key] !== '' ? settings[key] : def),
    };
  }, [data]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

/** Dark / light theme, shared by the website and the admin panel. */
export function useTheme() {
  const read = () => document.documentElement.getAttribute('data-theme') || 'light';
  const [theme, setTheme] = useState(read);
  const toggle = useCallback(() => {
    const next = read() === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    document.documentElement.setAttribute('data-bs-theme', next);
    try { localStorage.setItem('sn-theme', next); } catch (e) { /* storage blocked */ }
    setTheme(next);
  }, []);
  return [theme, toggle];
}
