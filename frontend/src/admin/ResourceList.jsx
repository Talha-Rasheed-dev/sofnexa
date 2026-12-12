import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useOutletContext, useParams, useSearchParams } from 'react-router-dom';
import { Alert, Loading, Pagination } from '../components/ui.jsx';
import NotFound from '../pages/NotFound.jsx';
import { fmtDate, limit, money } from '../lib.js';
import { adm } from './adminApi.js';

const BADGE = { paid: 'success', completed: 'success', active: 'success', won: 'success', unpaid: 'warning', pending: 'warning', new: 'warning', issued: 'warning', cancelled: 'danger', refunded: 'danger', lost: 'danger', suspended: 'danger', expired: 'danger' };
const BOOL = ['active', 'featured', 'published'];
const DATES = ['created_at', 'updated_at', 'expires_at'];

function Cell({ c, k, v }) {
  if ((c.badges || []).includes(k)) return <span className={`badge text-bg-${BADGE[v] || 'info'}`}>{v}</span>;
  if (BOOL.includes(k)) return <i className={`bi ${v ? 'bi-check-circle-fill text-success' : 'bi-x-circle text-secondary'}`} />;
  if (DATES.includes(k)) return fmtDate(v);
  if (k === 'price' || k === 'amount') return money(v);
  return limit(v ?? '', 50);
}

export default function ResourceList() {
  const { res } = useParams();
  const { schema } = useOutletContext();
  const c = schema.resources[res];
  const [params, setParams] = useSearchParams();
  const [data, setData] = useState(null);
  const location = useLocation();
  const [flash, setFlash] = useState((location.state && location.state.ok) || '');
  const [term, setTerm] = useState(params.get('q') || '');
  const q = params.get('q') || '';
  const status = params.get('status') || '';
  const page = parseInt(params.get('page') || '1', 10);

  const load = useCallback(() => {
    setData(null);
    adm(`/${res}`, { query: { q, status, page } }).then(setData);
  }, [res, q, status, page]);
  useEffect(() => { if (c) load(); }, [c, load]);
  useEffect(() => setTerm(q), [q, res]);

  if (!c) return <NotFound />;

  const update = (patch) => { const n = new URLSearchParams(params); Object.entries(patch).forEach(([k, v]) => (v ? n.set(k, v) : n.delete(k))); n.delete('page'); setParams(n); };
  const remove = async (id) => {
    if (!window.confirm('Delete this item?')) return;
    await adm(`/${res}/${id}`, { method: 'DELETE' });
    setFlash('Deleted.');
    load();
  };
  const hasStatus = c.fields.status && c.fields.status[1] === 'select';
  const hasInvoice = (c.extra_actions || []).includes('invoice');

  return (
    <>
      <h1 className="h4 mb-3">{c.label}</h1>
      <Alert ok={flash} />
      <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
        <form className="d-flex gap-2" onSubmit={(e) => { e.preventDefault(); update({ q: term }); }}>
          <input value={term} onChange={(e) => setTerm(e.target.value)} className="form-control form-control-sm" placeholder="Search..." aria-label="Search" />
          {hasStatus && (
            <select className="form-select form-select-sm" value={status} onChange={(e) => update({ status: e.target.value })} aria-label="Status">
              <option value="">All status</option>{Object.entries(c.fields.status[2]).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          )}
          <button className="btn btn-sm btn-outline-secondary" aria-label="Search"><i className="bi bi-search" /></button>
        </form>
        {!c.no_create && <Link to={`/admin/${res}/create`} className="btn btn-gold btn-sm"><i className="bi bi-plus-lg" /> Add {c.singular}</Link>}
      </div>
      <div className="card"><div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead><tr>{Object.values(c.columns).map((l) => <th key={l}>{l}</th>)}<th className="text-end">Actions</th></tr></thead>
          <tbody>
            {!data ? <tr><td colSpan={Object.keys(c.columns).length + 1}><Loading /></td></tr>
              : data.data.length ? data.data.map((row) => (
                <tr key={row.id}>
                  {Object.keys(c.columns).map((k) => <td key={k}><Cell c={c} k={k} v={row[k]} /></td>)}
                  <td className="text-end text-nowrap">
                    {hasInvoice && <Link to={`/admin/orders/${row.id}/invoice`} target="_blank" className="btn btn-sm btn-outline-secondary me-1" title="Invoice"><i className="bi bi-printer" /></Link>}
                    <Link to={`/admin/${res}/${row.id}/edit`} className="btn btn-sm btn-outline-info me-1" aria-label="Edit"><i className="bi bi-pencil" /></Link>
                    {!c.no_create && <button className="btn btn-sm btn-outline-danger" aria-label="Delete" onClick={() => remove(row.id)}><i className="bi bi-trash" /></button>}
                  </td>
                </tr>
              )) : <tr><td colSpan={Object.keys(c.columns).length + 1} className="text-center text-secondary py-5">Nothing here yet.</td></tr>}
          </tbody>
        </table>
      </div></div>
      {data && <div className="mt-3"><Pagination page={data.current_page} last={data.last_page} onPage={(p) => { const n = new URLSearchParams(params); n.set('page', p); setParams(n); }} /></div>}
    </>
  );
}
