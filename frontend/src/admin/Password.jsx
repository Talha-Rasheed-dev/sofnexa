import { useState } from 'react';
import { Alert } from '../components/ui.jsx';
import { useForm } from '../hooks.js';
import { adm } from './adminApi.js';

export default function Password() {
  const f = useForm({ current_password: '', password: '', password_confirmation: '' });
  const [done, setDone] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({}); setDone('');
    try { const r = await adm('/password', { method: 'POST', body: f.values }); setDone(r.message); f.reset(); }
    catch (err) { f.setErrors(err.errors || { error: [err.message] }); }
    f.setBusy(false);
  };
  return (
    <>
      <h1 className="h4 mb-3">Change password</h1>
      <Alert ok={done} errors={f.errors} />
      <form className="card p-4" style={{ maxWidth: 520 }} onSubmit={submit}>
        <div className="mb-3"><label className="form-label small text-secondary">Current password</label><input type="password" className="form-control" required autoComplete="current-password" {...f.bind('current_password')} /></div>
        <div className="mb-3"><label className="form-label small text-secondary">New password (min 10 characters)</label><input type="password" className="form-control" required minLength={10} autoComplete="new-password" {...f.bind('password')} /></div>
        <div className="mb-3"><label className="form-label small text-secondary">Confirm new password</label><input type="password" className="form-control" required minLength={10} autoComplete="new-password" {...f.bind('password_confirmation')} /></div>
        <div><button className="btn btn-gold px-4" disabled={f.busy}>{f.busy ? 'Saving...' : 'Update password'}</button></div>
      </form>
    </>
  );
}
