import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Accordion, Alert, Loading, Modal, PageHero } from '../components/ui.jsx';
import { useSite } from '../context.jsx';
import { useApi, useForm } from '../hooks.js';
import { api, lines, money } from '../lib.js';
import { useSeo } from '../seo.jsx';

const FAQS = [
  ['How much does a website or app cost?', 'The price depends on the number of pages or screens, the features you need and the deadline. After you share your requirements we send a clear written quotation, usually within 24 hours, so you know the cost before work starts.'],
  ['How long does a project take?', 'A business website normally takes two to four weeks. Mobile apps and ERP or POS systems take longer depending on the features. We agree a timeline with milestones before we begin.'],
  ['Do you work with clients outside Sahiwal?', 'Yes. Our office is at Jogi Chowk, Sahiwal, and we also work with clients across Pakistan and abroad through video calls, WhatsApp and regular progress updates.'],
  ['Will I get support after the project is delivered?', 'Yes. We offer bug fixing, security updates, backups and new features through our monthly and yearly maintenance plans, so your software stays fast and secure.'],
  ['Can you improve or redesign my existing website?', 'Yes. We can redesign an existing site, improve its speed and search engine optimisation, or add new features without starting from scratch.'],
];

export function InquiryModal({ service, onClose }) {
  const f = useForm({ name: '', phone: '', email: '', message: '', website: '' });
  const [done, setDone] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({});
    try {
      const r = await api('/contact', { method: 'POST', body: { ...f.values, type: 'inquiry', service } });
      setDone(r.message); f.reset();
    } catch (err) { f.setErrors(err.errors || { error: [err.message] }); }
    f.setBusy(false);
  };
  return (
    <Modal show={!!service} onClose={() => { setDone(''); onClose(); }} title="Service inquiry">
      <form onSubmit={submit}>
        <Alert ok={done} errors={f.errors} />
        <div className="mb-3"><label className="form-label">Service</label><input className="form-control" value={service || ''} readOnly /></div>
        <input className="hp" tabIndex="-1" autoComplete="off" {...f.bind('website')} />
        <div className="row g-3">
          <div className="col-md-6"><label className="form-label">Name *</label><input className="form-control" required {...f.bind('name')} /></div>
          <div className="col-md-6"><label className="form-label">Phone</label><input className="form-control" {...f.bind('phone')} /></div>
          <div className="col-12"><label className="form-label">Email *</label><input type="email" className="form-control" required {...f.bind('email')} /></div>
          <div className="col-12"><label className="form-label">Message *</label><textarea rows="3" className="form-control" required {...f.bind('message')} /></div>
        </div>
        <div className="text-end mt-3"><button className="btn btn-gold" disabled={f.busy}>{f.busy ? 'Sending...' : 'Send inquiry'}</button></div>
      </form>
    </Modal>
  );
}

export default function Services() {
  const { s } = useSite();
  const { data, loading } = useApi('/services');
  const [inquiry, setInquiry] = useState(null);

  useSeo({
    title: 'Web & App Development Services in Sahiwal',
    description: `Custom website, mobile app, ERP, UI/UX and SEO services from ${s('site_name', 'Sofnexa')}, a software house in Sahiwal, Pakistan. Free consultation and quotation.`,
    crumb: 'Our Services',
    ld: [
      { '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ...(data ? [{ '@type': 'ItemList', name: `${s('site_name', 'Sofnexa')} services`, itemListElement: data.services.map((sv, i) => ({ '@type': 'ListItem', position: i + 1, url: `${window.location.origin}/services/${sv.slug}`, name: sv.title })) }] : []),
    ],
  });

  return (
    <>
      <PageHero title="Our Services" lead="End-to-end digital services with clear deliverables." />
      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center mb-5">
            <div className="col-lg-7 reveal">
              <span className="eyebrow">What we do</span>
              <h2 className="section-title">Software, web and mobile services for growing businesses</h2>
              <p className="muted">{s('site_name', 'Sofnexa')} is a software house at Jogi Chowk, Sahiwal. We design and build websites, mobile apps and business software, and we keep them running after launch. Every service below has its own page with deliverables and how we work, and every project starts with a free consultation.</p>
            </div>
            <div className="col-lg-5 reveal"><ul className="check-list"><li>Free consultation and written quotation</li><li>Clear milestones and regular updates</li><li>Responsive, SEO-friendly delivery</li><li>Support and maintenance after launch</li></ul></div>
          </div>

          {loading && !data ? <Loading /> : data && (
            <div className="row g-4">
              {data.services.map((sv) => (
                <div className="col-md-6 col-lg-4" id={sv.slug} key={sv.id}>
                  <div className="card-x reveal d-flex flex-column">
                    <div className="icon-box"><i className={`bi ${sv.icon}`} aria-hidden="true" /></div>
                    <h3><Link to={`/services/${sv.slug}`} className="text-white">{sv.title}</Link></h3>
                    <p>{sv.short_desc}</p>
                    <ul className="check-list mb-3 small">{lines(sv.deliverables).slice(0, 3).map((d) => <li key={d}>{d}</li>)}</ul>
                    <div className="mt-auto d-flex gap-2 flex-wrap">
                      <Link to={`/services/${sv.slug}`} className="btn btn-gold btn-sm">View details</Link>
                      <button className="btn btn-ghost btn-sm" onClick={() => setInquiry(sv.title)}>Inquire</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {data && data.plans.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="text-center mb-5 reveal"><span className="eyebrow">Plans</span><h2 className="section-title">Maintenance &amp; subscription plans</h2><p className="section-lead">Predictable monthly or yearly pricing for hosting, support and updates.</p></div>
            <div className="row g-4 justify-content-center">
              {data.plans.map((p) => (
                <div className="col-md-6 col-lg-4" key={p.id}>
                  <div className={`card-x plan ${p.popular ? 'popular' : ''} reveal`}>
                    {p.popular && <span className="ribbon">POPULAR</span>}
                    <h3>{p.name}</h3>
                    <div className="my-3"><span className="price" style={{ fontSize: '2.2rem' }}>{money(p.price)}</span><span className="muted"> / {p.billing === 'yearly' ? 'year' : 'month'}</span></div>
                    <ul className="check-list mb-3">{lines(p.features).map((x) => <li key={x}>{x}</li>)}</ul>
                    {p.usage_limits && <div className="border-top pt-3 mb-3" style={{ borderColor: 'var(--line)' }}><small className="muted d-block mb-1">Usage limits</small>{lines(p.usage_limits).map((u) => <span className="tag" key={u}>{u}</span>)}</div>}
                    <button className={`btn ${p.popular ? 'btn-gold' : 'btn-ghost'} w-100`} onClick={() => setInquiry(`${p.name} plan`)}>Choose {p.name}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="text-center mb-4 reveal"><span className="eyebrow">FAQ</span><h2 className="section-title">Frequently asked questions</h2></div>
          <Accordion items={FAQS} />
        </div>
      </section>

      <InquiryModal service={inquiry} onClose={() => setInquiry(null)} />
    </>
  );
}
