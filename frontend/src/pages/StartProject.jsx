import { useState } from 'react';
import { Alert, PageHero } from '../components/ui.jsx';
import { useSite } from '../context.jsx';
import { useApi, useForm } from '../hooks.js';
import { api, waLink } from '../lib.js';
import { useSeo } from '../seo.jsx';

const BUDGETS = ['Under Rs. 50,000', 'Rs. 50,000 - 150,000', 'Rs. 150,000 - 500,000', 'Rs. 500,000+', 'Not sure yet'];

export default function StartProject() {
  const { s } = useSite();
  const { data } = useApi('/services');
  const f = useForm({ name: '', company: '', email: '', phone: '', service: '', budget: '', deadline: '', message: '', attachment: null });
  const [done, setDone] = useState('');
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

  useSeo({
    title: 'Start Your Software Project | Free Quotation',
    description: 'Share your requirements, budget and deadline and get a free quotation for your website, mobile app or business software within 24 hours.',
    crumb: 'Start a Project',
  });

  const submit = async (e) => {
    e.preventDefault();
    f.setBusy(true); f.setErrors({}); setDone('');
    const fd = new FormData();
    Object.entries(f.values).forEach(([k, v]) => { if (v !== null && v !== '') fd.append(k, v); });
    try {
      const r = await api('/start-project', { method: 'POST', body: fd });
      setDone(r.message); f.reset(); e.target.reset(); window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) { f.setErrors(err.errors || { error: [err.message] }); }
    f.setBusy(false);
  };

  return (
    <>
      <PageHero title="Start a Project" lead="Share your requirements and we will reply with a free quotation within 24 hours." />
      <section className="section"><div className="container"><div className="row g-5">
        <div className="col-lg-8">
          <Alert ok={done} errors={f.errors} />
          <form className="form-panel" onSubmit={submit}>
            <div className="row g-3">
              <div className="col-md-6"><label className="form-label">Full name *</label><input className="form-control" required {...f.bind('name')} /></div>
              <div className="col-md-6"><label className="form-label">Company</label><input className="form-control" {...f.bind('company')} /></div>
              <div className="col-md-6"><label className="form-label">Email *</label><input type="email" className="form-control" required {...f.bind('email')} /></div>
              <div className="col-md-6"><label className="form-label">Phone / WhatsApp *</label><input className="form-control" required {...f.bind('phone')} /></div>
              <div className="col-md-6"><label className="form-label">Service needed *</label>
                <select className="form-select" required {...f.bind('service')}><option value="">Select...</option>{data && data.services.map((x) => <option key={x.id}>{x.title}</option>)}<option>Other</option></select></div>
              <div className="col-md-6"><label className="form-label">Budget range *</label>
                <select className="form-select" required {...f.bind('budget')}><option value="">Select...</option>{BUDGETS.map((b) => <option key={b}>{b}</option>)}</select></div>
              <div className="col-md-6"><label className="form-label">Expected deadline</label><input type="date" min={tomorrow} className="form-control" {...f.bind('deadline')} /></div>
              <div className="col-md-6"><label className="form-label">Attachment (PDF, DOC, ZIP, image - max 10MB)</label><input type="file" className="form-control" onChange={(e) => f.set('attachment', e.target.files[0] || null)} /></div>
              <div className="col-12"><label className="form-label">Project requirements *</label><textarea rows="6" className="form-control" placeholder="Describe your idea, features, target users, references..." required {...f.bind('message')} /></div>
              <div className="col-12"><button className="btn btn-gold btn-lg" disabled={f.busy}><i className="bi bi-send me-1" /> {f.busy ? 'Submitting...' : 'Submit project brief'}</button></div>
            </div>
          </form>
        </div>
        <div className="col-lg-4">
          <div className="sidebar-box"><h2 className="h5">What happens next?</h2>
            <ul className="check-list"><li>We review your brief</li><li>We call / WhatsApp you to clarify</li><li>You receive a quotation and timeline</li><li>Work starts after your approval</li></ul></div>
          <div className="sidebar-box"><h2 className="h5">Prefer to chat?</h2>
            <a href={waLink(s('whatsapp'), `Hello ${s('site_name', 'Sofnexa')}, I want to start a project.`)} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-100 mb-2"><i className="bi bi-whatsapp me-1" /> WhatsApp</a>
            <a href={`tel:${s('phone').replace(/\s/g, '')}`} className="btn btn-ghost w-100"><i className="bi bi-telephone me-1" /> {s('phone')}</a></div>
        </div>
      </div></div></section>
    </>
  );
}
