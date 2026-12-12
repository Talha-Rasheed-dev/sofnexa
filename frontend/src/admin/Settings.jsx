import { useEffect, useState } from 'react';
import { Alert, Loading } from '../components/ui.jsx';
import { img } from '../lib.js';
import { adm, toFormData } from './adminApi.js';

export default function Settings() {
  const [data, setData] = useState(null);
  const [values, setValues] = useState({});
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState('');
  const [errors, setErrors] = useState({});

  const load = () => adm('/settings').then((r) => {
    setData(r);
    const v = {};
    Object.entries(r.values).forEach(([k, x]) => { v[k] = x ?? ''; });
    setValues(v);
  });
  useEffect(() => { load(); }, []);
  if (!data) return <Loading />;

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErrors({}); setFlash('');
    const send = { ...values };
    Object.entries(data.groups).forEach(([, fields]) => Object.entries(fields).forEach(([k, [, type]]) => { if (type === 'image' && !(send[k] instanceof File)) delete send[k]; }));
    try { const r = await adm('/settings', { method: 'POST', body: toFormData(send) }); setFlash(r.message); await load(); }
    catch (err) { setErrors(err.errors || { error: [err.message] }); }
    setBusy(false);
  };

  return (
    <>
      <h1 className="h4 mb-3">Settings</h1>
      <Alert ok={flash} errors={errors} />
      <form onSubmit={submit}>
        {Object.entries(data.groups).map(([group, fields]) => (
          <div className="card p-4 mb-4" key={group}>
            <h2 className="h5 mb-3">{group}</h2>
            <div className="row g-3">
              {Object.entries(fields).map(([k, [label, type]]) => (
                <div className={type === 'textarea' ? 'col-12' : 'col-md-6'} key={k}>
                  <label className="form-label small text-secondary" htmlFor={`s_${k}`}>{label}</label>
                  {type === 'textarea' ? <textarea id={`s_${k}`} rows="3" className="form-control" value={values[k] ?? ''} onChange={(e) => setValues({ ...values, [k]: e.target.value })} />
                    : type === 'image' ? (
                      <>{data.values[k] && <img src={img(data.values[k])} height="50" className="d-block mb-2 rounded" alt="" />}
                        <input id={`s_${k}`} type="file" accept="image/*" className="form-control" onChange={(e) => setValues({ ...values, [k]: e.target.files[0] || '' })} /></>
                    ) : type === 'color' ? <input id={`s_${k}`} type="color" className="form-control form-control-color w-100" value={values[k] || '#000000'} onChange={(e) => setValues({ ...values, [k]: e.target.value })} />
                      : <input id={`s_${k}`} className="form-control" value={values[k] ?? ''} onChange={(e) => setValues({ ...values, [k]: e.target.value })} />}
                </div>
              ))}
            </div>
          </div>
        ))}
        <button className="btn btn-gold px-4" disabled={busy}>{busy ? 'Saving...' : 'Save settings'}</button>
      </form>
    </>
  );
}
