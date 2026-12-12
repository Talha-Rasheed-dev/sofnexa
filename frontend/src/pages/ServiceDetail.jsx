import { Link, useParams } from 'react-router-dom';
import { Alert, Loading, PageHero } from '../components/ui.jsx';
import { ProjectCard } from '../components/cards.jsx';
import NotFound from './NotFound.jsx';
import { useSite } from '../context.jsx';
import { useApi, useForm } from '../hooks.js';
import { api, limit, lines, paragraphs, waLink } from '../lib.js';
import { useSeo } from '../seo.jsx';
import { useState } from 'react';

const STEPS = [
  ['Discover', 'We listen, define the scope and agree timeline and budget.'],
  ['Design', 'You approve wireframes and the visual design before development starts.'],
  ['Build', 'We develop in short sprints and show you progress regularly.'],
  ['Launch & support', 'We test, deploy, train your team and stay available afterwards.'],
];

function QuoteForm({ name }) {
  const { s } = useSite();
  const f = useForm({ name: '', email: '', phone: '', message: '', website: '' });
  const [done, setDone] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({}); setDone('');
    try {
      const r = await api('/contact', { method: 'POST', body: { ...f.values, type: 'inquiry', service: name } });
      setDone(r.message); f.reset();
    } catch (err) { f.setErrors(err.errors || { error: [err.message] }); }
    f.setBusy(false);
  };
  return (
    <form className="form-panel mb-4" onSubmit={submit}>
      <h2 className="h4 mb-3">Get a free quote</h2>
      <Alert ok={done} errors={f.errors} />
      <input className="hp" tabIndex="-1" autoComplete="off" {...f.bind('website')} />
      <div className="mb-2"><input className="form-control" placeholder="Your name *" required {...f.bind('name')} /></div>
      <div className="mb-2"><input type="email" className="form-control" placeholder="Email *" required {...f.bind('email')} /></div>
      <div className="mb-2"><input className="form-control" placeholder="Phone / WhatsApp" {...f.bind('phone')} /></div>
      <div className="mb-3"><textarea rows="3" className="form-control" placeholder={`Tell us about your ${name.toLowerCase()} needs *`} required {...f.bind('message')} /></div>
      <button className="btn btn-gold w-100" disabled={f.busy}>{f.busy ? 'Sending...' : 'Send enquiry'}</button>
      <a href={waLink(s('whatsapp'), `Hello ${s('site_name', 'Sofnexa')}, I need ${name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-100 mt-2"><i className="bi bi-whatsapp me-1" /> WhatsApp us</a>
    </form>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const { s } = useSite();
  const { data, loading, error } = useApi(`/services/${slug}`);
  const sv = data && data.service;
  const name = sv ? sv.title : '';

  useSeo(sv ? {
    title: `${name} in Sahiwal, Pakistan`,
    description: limit(`${sv.short_desc ? sv.short_desc + ' ' : ''}Professional ${name.toLowerCase()} by ${s('site_name', 'Sofnexa')} in Sahiwal. Free consultation and quotation.`, 158),
    crumb: `Services / ${name}`,
    ld: [{ '@type': 'Service', name: `${name} in Sahiwal, Pakistan`, serviceType: name, description: sv.short_desc, url: window.location.href, provider: { '@id': `${window.location.origin}/#org` }, areaServed: ['Sahiwal', 'Pakistan', 'Worldwide'] }],
  } : { title: 'Service', robots: 'noindex,follow' });

  if (error && error.status === 404) return <NotFound />;
  if (loading || !sv) return <Loading />;

  return (
    <>
      <PageHero title={`${name} in Sahiwal, Pakistan`} crumb={`Services / ${name}`} lead={sv.short_desc} />
      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="icon-box"><i className={`bi ${sv.icon}`} aria-hidden="true" /></div>
              <h2 className="section-title mt-0">About our {name.toLowerCase()} service</h2>
              {paragraphs(sv.description).map((p, i) => <p className="muted fs-6" key={i}>{p}</p>)}

              {sv.deliverables && (
                <>
                  <h2 className="mt-5 mb-3">What you get</h2>
                  <div className="row g-2">{lines(sv.deliverables).map((d) => <div className="col-md-6" key={d}><div className="card-x h-auto py-3 px-3"><i className="bi bi-check2-circle text-warning me-2" aria-hidden="true" />{d}</div></div>)}</div>
                </>
              )}

              <h2 className="mt-5 mb-3">How we work</h2>
              <div className="row g-3">
                {STEPS.map(([t, d], i) => <div className="col-sm-6" key={t}><div className="card-x h-auto"><div className="step-no" style={{ fontSize: '2rem' }}>0{i + 1}</div><h3 className="mt-1">{t}</h3><p className="mb-0">{d}</p></div></div>)}
              </div>

              <h2 className="mt-5 mb-3">Why choose {s('site_name', 'Sofnexa')}</h2>
              <ul className="check-list">
                <li>Local team at Jogi Chowk, Sahiwal, easy to meet and easy to reach on WhatsApp</li>
                <li>Clear quotation and milestones before any work begins</li>
                <li>Modern, responsive design and clean, maintainable code</li>
                <li>Support and updates after launch</li>
              </ul>
            </div>
            <div className="col-lg-4">
              <div style={{ position: 'sticky', top: 100 }}>
                <QuoteForm name={name} />
                <div className="sidebar-box">
                  <h2 className="h5">Other services</h2>
                  {data.others.map((o) => <Link key={o.id} className="d-block py-2 border-bottom" style={{ borderColor: 'var(--line)' }} to={`/services/${o.slug}`}>{o.title}</Link>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {data.projects.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
              <div><span className="eyebrow">Our work</span><h2 className="section-title mb-0">Recent projects</h2></div>
              <Link to="/portfolio" className="btn btn-ghost">Full portfolio <i className="bi bi-arrow-right" /></Link>
            </div>
            <div className="row g-4">{data.projects.map((p) => <div className="col-md-6 col-lg-4" key={p.id}><ProjectCard p={p} /></div>)}</div>
          </div>
        </section>
      )}
    </>
  );
}
