import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useSite } from '../context.jsx';
import { useGlobalReveal, useScrolled } from '../hooks.js';
import { waLink } from '../lib.js';
import { ThemeToggle } from './ui.jsx';

const LEGAL_LABEL = { 'privacy-policy': 'Privacy', 'terms-and-conditions': 'Terms', 'refund-policy': 'Refunds', 'license-terms': 'Licenses' };
const NAV = [['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/products', 'Products'], ['/blog', 'Blog'], ['/contact', 'Contact']];

function Brand() {
  const { s } = useSite();
  return (
    <Link className="brand" to="/">
      {s('logo') && !/\.svg$/i.test(s('logo'))
        ? <img src={'/' + s('logo')} alt={s('site_name', 'Sofnexa')} width="40" height="40" />
        : <span className="mark"><i className="bi bi-hexagon-fill" aria-hidden="true" /></span>}
      <span>{s('site_name', 'Sofnexa')}</span>
    </Link>
  );
}

function Navbar() {
  const { pathname } = useLocation();
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <nav className={`navbar navbar-expand-lg site-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Brand />
        <button className="navbar-toggler" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i className="bi bi-list fs-3" /></button>
        <div className={`navbar-collapse collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto">
            {NAV.map(([to, label]) => (
              <li className="nav-item" key={to}>
                <NavLink to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive || (to !== '/' && pathname.startsWith(to)) ? 'active' : ''}`}>{label}</NavLink>
              </li>
            ))}
          </ul>
          <div className="d-flex align-items-center gap-2 mt-3 mt-lg-0">
            <ThemeToggle />
            <Link to="/start-project" className="btn btn-gold btn-sm">Start a Project <i className="bi bi-arrow-up-right" /></Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  const { s, legal } = useSite();
  const site = s('site_name', 'Sofnexa');
  const phone = s('phone').replace(/\s/g, '');
  return (
    <footer>
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <Link className="brand mb-3" to="/"><span className="mark"><i className="bi bi-hexagon-fill" aria-hidden="true" /></span><span>{site}</span></Link>
            <p className="muted">{s('tagline')}. Custom software, web and mobile apps, and ready-made products from Sahiwal for the world.</p>
            <div className="social mt-3">
              {[['facebook', 'bi-facebook'], ['linkedin', 'bi-linkedin'], ['github', 'bi-github'], ['instagram', 'bi-instagram']].map(([k, ic]) => s(k) && (
                <a key={k} href={s(k)} target="_blank" rel="noopener noreferrer" aria-label={k}><i className={`bi ${ic}`} /></a>
              ))}
              <a href={waLink(s('whatsapp'))} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="bi bi-whatsapp" /></a>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <p className="fh">Company</p>
            <Link className="fl" to="/about">About us</Link><Link className="fl" to="/portfolio">Portfolio</Link>
            <Link className="fl" to="/blog">Blog</Link><Link className="fl" to="/contact">Contact</Link>
          </div>
          <div className="col-6 col-lg-2">
            <p className="fh">Solutions</p>
            <Link className="fl" to="/services">Services</Link><Link className="fl" to="/products">Products</Link>
            <Link className="fl" to="/start-project">Start a project</Link>
          </div>
          <div className="col-lg-4">
            <p className="fh">Get in touch</p>
            <p className="muted mb-2"><i className="bi bi-geo-alt text-warning me-2" />{s('address')}</p>
            <p className="muted mb-2"><i className="bi bi-telephone text-warning me-2" /><a className="muted" href={`tel:${phone}`}>{s('phone')}</a></p>
            <p className="muted mb-2"><i className="bi bi-whatsapp text-warning me-2" /><a className="muted" href={waLink(s('whatsapp'))} target="_blank" rel="noopener noreferrer">{s('whatsapp')}</a></p>
            <p className="muted mb-2"><i className="bi bi-envelope text-warning me-2" /><a className="muted" href={`mailto:${s('email')}`}>{s('email')}</a></p>
            <p className="muted mb-0"><i className="bi bi-clock text-warning me-2" />{s('hours')}</p>
          </div>
        </div>
        <div className="copy d-flex flex-wrap justify-content-between gap-2">
          <span>&copy; {new Date().getFullYear()} {site}. All rights reserved.</span>
          <span>
            {legal.map((p, i) => (
              <span key={p.slug}>{i > 0 && ' · '}<Link className="muted" to={`/legal/${p.slug}`}>{LEGAL_LABEL[p.slug] || p.title}</Link></span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { s, ready } = useSite();
  const { pathname } = useLocation();
  const scrolled = useScrolled(500);
  useGlobalReveal();  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    document.body.classList.remove('is-admin');
    const id = s('analytics_id');
    if (!id || document.getElementById('ga-script')) return;
    const sc = document.createElement('script');
    sc.id = 'ga-script'; sc.async = true; sc.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    document.head.appendChild(sc);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', id);
  }, [s, ready]);

  return (
    <>
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <a href={waLink(s('whatsapp'), `Hello ${s('site_name', 'Sofnexa')}, I need some information.`)} target="_blank" rel="noopener noreferrer" className="wa-float" aria-label="Chat on WhatsApp"><i className="bi bi-whatsapp" /></a>
      <button className={`to-top ${scrolled ? 'show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><i className="bi bi-chevron-up" /></button>
    </>
  );
}
