import { useEffect, useRef, useState } from 'react';
import { api } from './lib.js';

/** Loads JSON from the API. Re-runs when `path` or `query` changes. */
export function useApi(path, query) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const key = path + '?' + JSON.stringify(query || {});

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ data: s.data, loading: true, error: null }));
    api(path, { query })
      .then((data) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((error) => !cancelled && setState({ data: null, loading: false, error }));
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}

/** Form state + API errors in one place. */
export function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setValues((s) => ({ ...s, [k]: v }));
  const bind = (k) => ({
    name: k,
    value: values[k] ?? '',
    onChange: (e) => set(k, e.target.type === 'file' ? e.target.files[0] : e.target.value),
  });
  return { values, set, bind, errors, setErrors, busy, setBusy, reset: () => { setValues(initial); setErrors({}); } };
}

/** Fades in every .reveal element (also those added later by async data). */
export function useGlobalReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    const seen = new WeakSet();
    const scan = () => document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('root'), { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

export function useScrolled(offset) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const on = () => setV(window.scrollY > offset);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [offset]);
  return v;
}

export function usePrevious(v) {
  const r = useRef();
  useEffect(() => { r.current = v; });
  return r.current;
}
