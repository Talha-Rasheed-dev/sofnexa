import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert } from '../components/ui.jsx';
import { useSite } from '../context.jsx';
import { useForm } from '../hooks.js';
import { adm, getToken, setToken } from './adminApi.js';

export default function Login() {
  const navigate = useNavigate();
  const { s } = useSite();
  const f = useForm({ email: '', password: '' });

  useEffect(() => {
    document.body.classList.add('is-admin');
    document.title = `Admin Login | ${s('site_name', 'Sofnexa')}`;
    const robots = document.head.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute('content', 'noindex,nofollow');
    if (getToken()) navigate('/admin', { replace: true });
    return () => document.body.classList.remove('is-admin');
  }, [navigate, s]);

  const submit = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({});
    try {
      const r = await adm('/login', { method: 'POST', body: f.values });
      setToken(r.token);
      navigate('/admin', { replace: true });
    } catch (err) { f.setErrors(err.errors || { email: [err.message] }); }
    f.setBusy(false);
  };

  return (
    <div className="adm adm-login">
      <form className="adm-box" onSubmit={submit}>
        <h1 className="h3 mb-1"><i className="bi bi-hexagon-fill" style={{ color: 'var(--accent)' }} /> {s('site_name', 'Sofnexa')}</h1>
        <p className="text-secondary mb-4">Admin sign in</p>
        <Alert errors={f.errors} />
        <div className="mb-3"><label className="form-label">Email</label><input type="email" className="form-control" required autoFocus {...f.bind('email')} /></div>
        <div className="mb-3"><label className="form-label">Password</label><input type="password" className="form-control" required {...f.bind('password')} /></div>
        <button className="btn btn-gold w-100 py-2" disabled={f.busy}>{f.busy ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </div>
  );
}
