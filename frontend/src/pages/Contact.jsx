import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, PageHero } from '../components/ui.jsx';
import { useSite } from '../context.jsx';
import { useForm } from '../hooks.js';
import { api, waLink } from '../lib.js';
import { useSeo } from '../seo.jsx';

const FAQS = [
  ['How quickly will you reply to my enquiry?', 'We reply to every project enquiry within 24 hours, usually much sooner on WhatsApp during working hours.'],
  ['Can I visit your office in Sahiwal?', 'Yes. We are at Jogi Chowk, Sahiwal. Please message us first so we can fix a time and have the right person available to meet you.'],
  ['What should I send for a quotation?', 'A short description of what you want to build, the features you need, your budget range and your deadline. Examples of websites or apps you like also help.'],
  ['Do you offer free consultation?', 'Yes. The first discussion about your idea, scope and budget is free and without obligation.'],
];

export default function Contact() {
  const { s } = useSite();
  const site = s('site_name', 'Sofnexa');
  const f = useForm({ name: '', phone: '', email: '', service: '', message: '', website: '' });
  const [done, setDone] = useState('');

  useSeo({
    title: 'Contact Our Software House in Sahiwal',
    description: `Contact ${site} at Jogi Chowk, Sahiwal by phone, WhatsApp or email, or send a message. We reply to project enquiries within 24 hours.`,
    crumb: 'Contact Us',
    ld: [
      { '@type': 'ContactPage', name: `Contact ${site}`, url: window.location.href, mainEntity: { '@id': `${window.location.origin}/#org` } },
      { '@type': 'FAQPage', mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  });

  const submit = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({}); setDone('');
    try { const r = await api('/contact', { method: 'POST', body: f.values }); setDone(r.message); f.reset(); }
    catch (err) { f.setErrors(err.errors || { error: [err.message] }); }
    f.setBusy(false);
  };

  const cards = [
    ['bi-geo-alt', 'Address', s('address'), null],
    ['bi-telephone', 'Phone', s('phone'), `tel:${s('phone').replace(/\s/g, '')}`],
    ['bi-whatsapp', 'WhatsApp', s('whatsapp'), waLink(s('whatsapp'), `Hello ${site}`)],
    ['bi-envelope', 'Email', s('email'), `mailto:${s('email')}`],
    ['bi-clock', 'Business hours', s('hours'), null],
  ];

  return (
    <>
      <PageHero title="Contact Us" lead="We would love to hear about your project." />
      <section className="section"><div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            {cards.map(([ic, l, v, href]) => (
              <div className="card-x h-auto mb-3 d-flex gap-3 align-items-center py-3 reveal" key={l}>
                <div className="icon-box mb-0 flex-shrink-0"><i className={`bi ${ic}`} aria-hidden="true" /></div>
                <div><small className="muted">{l}</small>
                  <div className="fw-semibold">{href ? <a href={href} className="text-white" {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{v}</a> : v}</div></div>
              </div>
            ))}
          </div>
          <div className="col-lg-7">
            <Alert ok={done} errors={f.errors} />
            <form className="form-panel" onSubmit={submit}>
              <input className="hp" tabIndex="-1" autoComplete="off" {...f.bind('website')} />
              <h2 className="h4 mb-4">Send us a message</h2>
              <div className="row g-3">
                <div className="col-md-6"><label className="form-label">Name *</label><input className="form-control" required {...f.bind('name')} /></div>
                <div className="col-md-6"><label className="form-label">Phone</label><input className="form-control" {...f.bind('phone')} /></div>
                <div className="col-md-6"><label className="form-label">Email *</label><input type="email" className="form-control" required {...f.bind('email')} /></div>
                <div className="col-md-6"><label className="form-label">Subject</label><input className="form-control" {...f.bind('service')} /></div>
                <div className="col-12"><label className="form-label">Message *</label><textarea rows="5" className="form-control" required {...f.bind('message')} /></div>
                <div className="col-12"><button className="btn btn-gold btn-lg" disabled={f.busy}>{f.busy ? 'Sending...' : 'Send message'} <i className="bi bi-send ms-1" /></button></div>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-5 rounded-4 overflow-hidden" style={{ border: '1px solid var(--line)' }}>
          <iframe title="Map" width="100%" height="380" style={{ border: 0 }} loading="lazy" src={s('map_embed') || 'https://maps.google.com/maps?q=' + encodeURIComponent(s('address') || 'Jogi Chowk, Sahiwal, Pakistan') + '&output=embed'} />
        </div>

        <div className="row g-5 mt-4">
          <div className="col-lg-6 reveal">
            <span className="eyebrow">Visit us</span>
            <h2 className="section-title">Our office in Sahiwal</h2>
            <p className="muted">{site} is located at {s('address')}. The office is in Sahiwal and easy to reach by car, rickshaw or bike. Our team is available {s('hours')}.</p>
            <p className="muted">Not in Sahiwal? No problem. We work with clients across Pakistan and abroad through WhatsApp, phone and video calls, with regular progress updates at every milestone.</p>
          </div>
          <div className="col-lg-6 reveal">
            <span className="eyebrow">What happens next</span>
            <h2 className="section-title">After you contact us</h2>
            <ol className="check-list" style={{ listStyle: 'none' }}>
              <li>We read your message and reply within 24 hours.</li>
              <li>We schedule a free call or meeting to understand your goals.</li>
              <li>You receive a written quotation with scope, timeline and price.</li>
              <li>Work starts once you approve, with milestones and regular updates.</li>
            </ol>
            <Link to="/start-project" className="btn btn-gold mt-2">Start a project</Link>
          </div>
        </div>

        <div className="mt-5" style={{ maxWidth: 860 }}>
          <span className="eyebrow">FAQ</span>
          <h2 className="section-title">Contact questions</h2>
          {FAQS.map(([q, a]) => <div className="card-x h-auto mb-3" key={q}><h3>{q}</h3><p className="mb-0">{a}</p></div>)}
        </div>
      </div></section>
    </>
  );
}
