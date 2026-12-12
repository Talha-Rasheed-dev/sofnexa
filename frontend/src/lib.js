// Small shared helpers: API client, formatting, links.

export class ApiError extends Error {
  constructor(status, data) {
    super((data && data.message) || 'Request failed');
    this.status = status;
    this.errors = (data && data.errors) || {};
  }
}

export async function api(path, { method = 'GET', body, token, query } = {}) {
  let url = '/api' + path;
  if (query) {
    const qs = new URLSearchParams();
    Object.entries(query).forEach(([k, v]) => {
      if (Array.isArray(v)) v.forEach((x) => qs.append(k + '[]', x));
      else if (v !== undefined && v !== null && v !== '') qs.append(k, v);
    });
    const s = qs.toString();
    if (s) url += '?' + s;
  }
  const headers = { Accept: 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  let payload = body;
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }
  const res = await fetch(url, { method, headers, body: payload });
  let data = null;
  try { data = await res.json(); } catch (e) { /* empty body */ }
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}

export const lines = (t) => String(t || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
export const paragraphs = (t) => String(t || '').split(/\r?\n\s*\r?\n/).map((x) => x.trim()).filter(Boolean);
export const money = (n) => 'Rs. ' + Number(n || 0).toLocaleString('en-US');
export const img = (p) => (!p ? '/og-default.jpg' : /^https?:/.test(p) ? p : '/' + String(p).replace(/^\//, ''));
export const csv = (t) => String(t || '').split(',').map((x) => x.trim()).filter(Boolean);

export function intlPhone(n) {
  const d = String(n || '').replace(/\D/g, '');
  if (!d) return '';
  return d.startsWith('0') ? '+92' + d.slice(1) : '+' + d;
}

export function waLink(number, text = '') {
  let n = String(number || '').replace(/\D/g, '');
  if (n.startsWith('0')) n = '92' + n.slice(1);
  return 'https://wa.me/' + n + (text ? '?text=' + encodeURIComponent(text) : '');
}

export const fmtDate = (d, opts = { year: 'numeric', month: 'short', day: '2-digit' }) =>
  d ? new Date(d).toLocaleDateString('en-GB', opts) : '';

export const limit = (t, n) => {
  const s = String(t || '');
  return s.length > n ? s.slice(0, n).trimEnd() + '...' : s;
};

/** Rewrites root-relative links inside CMS HTML so they work under the current origin (kept as-is, SPA handles them). */
export const stripTags = (h) => String(h || '').replace(/<[^>]*>/g, ' ');
