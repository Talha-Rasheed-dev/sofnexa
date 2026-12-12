import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { Alert, Loading } from '../components/ui.jsx';
import NotFound from '../pages/NotFound.jsx';
import { fmtDate, img, money } from '../lib.js';
import { adm, toFormData } from './adminApi.js';

const HALF = ['text', 'number', 'select', 'date', 'email'];

export default function ResourceForm() {
  const { res, id } = useParams();
  const { schema } = useOutletContext();
  const navigate = useNavigate();
  const c = schema.resources[res];
  const editing = !!id;
  const [row, setRow] = useState(null);
  const [orders, setOrders] = useState(null);
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState('');

  useEffect(() => {
    if (!c) return;
    const base = {};
    Object.entries(c.fields).forEach(([k, f]) => { base[k] = f[1] === 'checkbox' ? !editing : ''; });
    setValues(base);
    if (!editing) { setRow({}); return; }
    setRow(null);
    adm(`/${res}/${id}`).then((r) => {
      setRow(r.row);
      setOrders(r.orders || null);
      const v = {};
      Object.entries(c.fields).forEach(([k, f]) => {
        let x = r.row[k];
        if (f[1] === 'checkbox') x = !!x;
        else if (f[1] === 'date') x = x ? String(x).slice(0, 10) : '';
        else if (f[1] === 'image') x = null;
        else if (x === null || x === undefined) x = '';
        v[k] = x;
      });
      setValues(v);
    });
  }, [c, res, id, editing]);

  if (!c) return <NotFound />;
  if (!row) return <Loading />;

  const set = (k, v) => setValues((s) => ({ ...s, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErrors({}); setFlash('');
    const data = { ...values };
    Object.entries(c.fields).forEach(([k, f]) => { if (f[1] === 'image' && !data[k]) delete data[k]; });
    try {
      const r = editing
        ? await adm(`/${res}/${id}`, { method: 'POST', body: toFormData(data, { _method: 'PUT' }) })
        : await adm(`/${res}`, { method: 'POST', body: toFormData(data) });
      navigate(`/admin/${res}`, { state: { ok: r.message } });
    } catch (err) { setErrors(err.errors || { error: [err.message] }); window.scrollTo(0, 0); }
    setBusy(false);
  };

  const licenseAction = async (action) => {
    const r = await adm(`/licenses/${id}/${action}`, { method: 'POST' });
    setRow(r.row); setFlash(r.message);
    set('status', r.row.status); set('expires_at', r.row.expires_at ? String(r.row.expires_at).slice(0, 10) : '');
  };

  return (
    <>
      <Link to={`/admin/${res}`} className="text-secondary text-decoration-none"><i className="bi bi-arrow-left" /> Back to {c.label}</Link>
      <h1 className="h4 my-3">{editing ? 'Edit' : 'New'} {c.singular}</h1>
      <Alert ok={flash} errors={errors} />
      <div className="row g-4">
        <div className="col-xl-8">
          <form className="card p-4" onSubmit={submit}>
            <div className="row g-3">
              {Object.entries(c.fields).map(([k, f]) => {
                const [label, type, extra] = f;
                const v = values[k];
                return (
                  <div className={HALF.includes(type) ? 'col-md-6' : 'col-12'} key={k}>
                    {type === 'checkbox' ? (
                      <div className="form-check form-switch mt-md-4"><input className="form-check-input" type="checkbox" id={`f_${k}`} checked={!!v} onChange={(e) => set(k, e.target.checked)} /><label className="form-check-label" htmlFor={`f_${k}`}>{label}</label></div>
                    ) : (
                      <>
                        <label className="form-label small text-secondary" htmlFor={`f_${k}`}>{label}</label>
                        {type === 'textarea' ? <textarea id={`f_${k}`} rows={extra || 4} className="form-control" value={v ?? ''} onChange={(e) => set(k, e.target.value)} />
                          : type === 'select' ? (
                            <select id={`f_${k}`} className="form-select" value={v ?? ''} onChange={(e) => set(k, e.target.value)}>
                              {extra === 'products'
                                ? <><option value="">—</option>{Object.entries(schema.options.products).map(([ov, ol]) => <option key={ov} value={ov}>{ol}</option>)}</>
                                : Object.entries(extra).map(([ov, ol]) => <option key={ov} value={ov}>{ol}</option>)}
                            </select>
                          ) : type === 'image' ? (
                            <>
                              {row[k] && <img src={img(row[k])} height="70" className="rounded mb-2 d-block" alt="" />}
                              <input id={`f_${k}`} type="file" accept="image/*" className="form-control" onChange={(e) => set(k, e.target.files[0] || null)} />
                            </>
                          ) : <input id={`f_${k}`} type={['email', 'number', 'date'].includes(type) ? type : 'text'} className="form-control" value={v ?? ''} onChange={(e) => set(k, e.target.value)} />}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-4"><button className="btn btn-gold px-4" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button></div>
          </form>
        </div>
        <div className="col-xl-4">
          {editing && c.show_attachment && row.attachment && <div className="card p-3 mb-3"><b>Attachment</b><a href={`/${row.attachment}`} target="_blank" rel="noopener noreferrer" className="mt-2"><i className="bi bi-paperclip" /> {row.attachment.split('/').pop()}</a></div>}
          {editing && (c.extra_actions || []).includes('license') && (
            <div className="card p-3 mb-3"><b className="mb-2">License actions</b>
              {[['activate', 'Activate', 'success'], ['suspend', 'Suspend', 'warning'], ['expire', 'Expire', 'danger'], ['renew', 'Renew +1 year', 'info']].map(([a, l, col]) => (
                <button key={a} type="button" className={`btn btn-outline-${col} btn-sm w-100 mb-2`} onClick={() => licenseAction(a)}>{l}</button>
              ))}
            </div>
          )}
          {editing && (c.extra_actions || []).includes('invoice') && <div className="card p-3 mb-3"><Link to={`/admin/orders/${id}/invoice`} target="_blank" className="btn btn-outline-secondary btn-sm"><i className="bi bi-printer" /> Open invoice</Link></div>}
          {orders && (
            <div className="card p-3"><b className="mb-2">Orders ({orders.length})</b>
              {orders.length ? orders.map((o) => (
                <div key={o.id} className="d-flex justify-content-between small py-1 border-top border-secondary-subtle"><Link to={`/admin/orders/${o.id}/edit`}>{o.order_no}</Link><span>{money(o.amount)} <span className="badge text-bg-secondary">{o.status}</span></span></div>
              )) : <small className="text-secondary">No orders.</small>}
            </div>
          )}
          {editing && row.created_at && <small className="text-secondary d-block mt-3">Created {fmtDate(row.created_at)}</small>}
        </div>
      </div>
    </>
  );
}
