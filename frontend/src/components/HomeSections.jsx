import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { img } from '../lib.js';
import { Accordion } from './ui.jsx';

/** Full-width hero background slider. Banners are uploaded in Admin > Banners; the hero text sits on top of them. */
export function BannerSlider({ banners }) {
  const [i, setI] = useState(0);
  const n = banners.length;
  useEffect(() => { if (i >= n) setI(0); }, [n, i]);
  useEffect(() => {
    if (n < 2) return undefined;
    const t = setInterval(() => setI((k) => (k + 1) % n), 5500);
    return () => clearInterval(t);
  }, [n]);
  return (
    <div className="hero-banners" aria-hidden="true">
      {banners.map((b, k) => (
        <div key={b.id} className={`banner-slide ${k === i ? 'on' : ''}`}>
          <img src={img(b.image)} alt="" loading={k === 0 ? 'eager' : 'lazy'} decoding="async" />
        </div>
      ))}
      <div className="hero-banner-shade" />
      {n > 1 && (
        <div className="banner-dots">
          {banners.map((b, k) => <button key={b.id} type="button" tabIndex={-1} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}
        </div>
      )}
    </div>
  );
}

const ABOUT_TABS = [
  ['Problem solving', 'bi-puzzle', 'We start with your real problem, not a template.', ['Replace manual work and spreadsheets with simple software', 'Plain-language advice, no jargon', 'Solutions sized for your budget and team']],
  ['Our mission', 'bi-bullseye', 'Make good software affordable for growing businesses.', ['Quality websites, apps and ERP at fair prices', 'Clean code you can extend later', 'Honest timelines and milestone-based delivery']],
  ['Our vision', 'bi-eye', 'Be the software partner businesses stay with for years.', ['Long-term support after launch', 'Continuous improvement as your business grows', 'A trusted local team with global standards']],
];

const PROCESS = [
  ['bi-chat-square-text', 'Understand your goals', 'We listen first: your business, your users and what success looks like. You get a clear scope and a free quotation.'],
  ['bi-palette', 'Design, build and test', 'We design the interface, build in short milestones and show you progress often, so there are no surprises.'],
  ['bi-rocket-takeoff', 'Launch and support', 'We deploy, train your team and stay available on WhatsApp and calls for fixes and new features.'],
];

const HOME_FAQS = [
  ['What services do you offer?', 'Web and app development, UI/UX design, digital marketing, video editing, SEO, Fiverr/Upwork freelancing setup and AI agents, plus ready-made software like POS, Hisaabi Khata, committee and dairy shop software.'],
  ['How long does a project take?', 'A business website usually takes 2 to 4 weeks. Apps and custom systems take longer depending on features. You get a timeline with the quotation.'],
  ['Will my website work on mobile?', 'Yes. Every site we build is responsive and tested on phones, tablets and desktops.'],
  ['Do you help with SEO?', 'Yes. Sites are built SEO-ready (fast, clean structure, meta tags, sitemap) and we offer ongoing SEO if you want to rank higher.'],
  ['Do you provide support after launch?', 'Yes. We fix bugs, update and add features after launch, and offer maintenance plans.'],
];

/** Tabbed "problem / mission / vision" panel. */
export function AboutTabs() {
  const [i, setI] = useState(0);
  const [, icon, title, points] = ABOUT_TABS[i];
  return (
    <section className="section">
      <div className="container">
        <div className="text-center mb-4 reveal"><span className="eyebrow">About us</span><h2 className="section-title">Software built around your business</h2></div>
        <div className="about-tabs reveal">
          <div className="tab-bar" role="tablist">
            {ABOUT_TABS.map(([label, ic], k) => (
              <button key={label} type="button" role="tab" aria-selected={i === k} className={i === k ? 'on' : ''} onClick={() => setI(k)}>
                <i className={`bi ${ic}`} aria-hidden="true" /> {label}
              </button>
            ))}
          </div>
          <div className="tab-body" key={i}>
            <div className="tab-art" aria-hidden="true"><i className={`bi ${icon}`} /></div>
            <div>
              <h3>{title}</h3>
              <ul className="ticks">{points.map((t) => <li key={t}><i className="bi bi-check2-circle" aria-hidden="true" /> {t}</li>)}</ul>
              <Link to="/about" className="link-more">Know more <i className="bi bi-arrow-right" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Three numbered steps. */
export function Process() {
  return (
    <section className="section py-4">
      <div className="container"><div className="dark-panel section-dark">
        <div className="text-center mb-5 reveal">
          <span className="cta-pill">How we work</span>
          <h2 className="section-title">A simple, clear process</h2>
          <p className="section-lead mx-auto">Three steps from first call to a live product.</p>
        </div>
        <div className="row g-4 process">
          {PROCESS.map(([ic, t, d], k) => (
            <div className="col-md-4" key={t}>
              <div className="card-x reveal process-card">
                <span className="big-no" aria-hidden="true">0{k + 1}</span>
                <div className="icon-box"><i className={`bi ${ic}`} aria-hidden="true" /></div>
                <h3>{t}</h3><p>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div></div>
    </section>
  );
}

/** Heading on the left, accordion on the right. */
export function HomeFaq() {
  return (
    <section className="section">
      <div className="container">
        <div className="row g-5 align-items-start">
          <div className="col-lg-5 reveal why-sticky">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Questions we hear often</h2>
            <p className="section-lead">Can&apos;t find your answer? Message us on WhatsApp or send a project brief and we&apos;ll reply within 24 hours.</p>
            <Link to="/contact" className="btn btn-ghost mt-2">Contact us <i className="bi bi-arrow-right" /></Link>
          </div>
          <div className="col-lg-7 reveal"><div className="faq-card"><Accordion items={HOME_FAQS} /></div></div>
        </div>
      </div>
    </section>
  );
}
