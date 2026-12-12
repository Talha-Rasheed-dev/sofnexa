import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ThemeToggle, Loading } from '../components/ui.jsx';
import { useSite } from '../context.jsx';
import { adm, getToken, setToken } from './adminApi.js';

export default function AdminLayout() {
  const navigate = useNavigate();
  const { s } = useSite();
  const [user, setUser] = useState(null);
  const [schema, setSchema] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.add('is-admin');
    document.title = `Admin | ${s('site_name', 'Sofnexa')}`;
    const robots = document.head.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute('content', 'noindex,nofollow');
    return () => document.body.classList.remove('is-admin');
  }, [s]);

  useEffect(() => {
    if (!getToken()) { navigate('/admin/login', { replace: true }); return; }
    adm('/me').then((r) => setUser(r.user)).catch(() => {});
    adm('/schema').then(setSchema).catch(() => {});
  }, [navigate]);

  const logout = async () => {
    try { await adm('/logout', { method: 'POST' }); } catch (e) { /* already invalid */ }
    setToken(null);
    navigate('/admin/login', { replace: true });
  };

  if (!user || !schema) return <div className="adm"><Loading /></div>;

  const link = ({ isActive }) => `l ${isActive ? 'on' : ''}`;
  return (
    <div className="adm">
      <aside className={`adm-side ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
        <Link className="adm-brand" to="/admin"><i className="bi bi-hexagon-fill me-2" />{s('site_name', 'Sofnexa')} <small className="text-secondary fw-normal">Admin</small></Link>
        <div className="py-2">
          <NavLink end className={link} to="/admin"><i className="bi bi-speedometer2" /> Dashboard</NavLink>
          {Object.entries(schema.resources).map(([k, c]) => <NavLink key={k} className={link} to={`/admin/${k}`}><i className={`bi ${c.icon}`} /> {c.label}</NavLink>)}
          <NavLink className={link} to="/admin/password"><i className="bi bi-shield-lock" /> Change password</NavLink>
          <NavLink className={link} to="/admin/sitemap"><i className="bi bi-diagram-2" /> Sitemap / SEO</NavLink>
          <NavLink className={link} to="/admin/settings"><i className="bi bi-sliders" /> Settings</NavLink>
          <a className="l" href="/" target="_blank" rel="noopener noreferrer"><i className="bi bi-box-arrow-up-right" /> View website</a>
        </div>
      </aside>
      <div className="adm-main">
        <div className="adm-top d-flex justify-content-between align-items-center">
          <button className="btn btn-sm btn-outline-secondary d-lg-none" aria-label="Menu" onClick={() => setOpen(!open)}><i className="bi bi-list" /></button>
          <div className="ms-auto d-flex align-items-center gap-3">
            <small className="text-secondary d-none d-md-inline">{user.email}</small>
            <ThemeToggle className="adm-theme" />
            <button className="btn btn-sm btn-outline-secondary" onClick={logout}><i className="bi bi-box-arrow-right" /> Logout</button>
          </div>
        </div>
        <div className="p-3 p-lg-4"><Outlet context={{ schema }} /></div>
      </div>
    </div>
  );
}
