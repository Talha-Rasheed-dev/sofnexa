import { api } from '../lib.js';

const KEY = 'sn-admin-token';

export const getToken = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
export const setToken = (t) => { try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY); } catch (e) { /* storage blocked */ } };

/** API call to /api/admin/... with the stored token. A 401 sends the user back to the login page. */
export async function adm(path, opts = {}) {
  try {
    return await api('/admin' + path, { ...opts, token: getToken() });
  } catch (err) {
    if (err.status === 401 && !path.startsWith('/login')) {
      setToken(null);
      if (!window.location.pathname.startsWith('/admin/login')) window.location.href = '/admin/login';
    }
    throw err;
  }
}

/** Builds FormData from a plain object (files, booleans and nulls handled). */
export function toFormData(values, extra = {}) {
  const fd = new FormData();
  Object.entries(values).forEach(([k, v]) => {
    if (v === null || v === undefined) return;
    if (typeof v === 'boolean') fd.append(k, v ? '1' : '0');
    else fd.append(k, v);
  });
  Object.entries(extra).forEach(([k, v]) => fd.append(k, v));
  return fd;
}
