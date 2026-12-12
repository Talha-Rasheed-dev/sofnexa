import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroTech from '../components/HeroTech.jsx';
import { BannerSlider, HomeFaq, Process } from '../components/HomeSections.jsx';
import { Counter, Loading, Loop } from '../components/ui.jsx';
import { PostCard, ProductCard, ProjectCard } from '../components/cards.jsx';
import { useSite } from '../context.jsx';
import { useApi } from '../hooks.js';
import { useSeo } from '../seo.jsx';
import { waLink } from '../lib.js';

const TECH = ['Laravel', 'PHP', 'MySQL', 'Flutter', 'React', 'Vue.js', 'Bootstrap', 'REST APIs', 'Firebase', 'WordPress', 'Python', 'Node.js'];
const WHY = [
  ['bi-gem', 'Premium quality', 'Pixel-perfect interfaces and clean, maintainable code.'],
  ['bi-chat-dots', 'Clear communication', 'Regular updates on WhatsApp and calls, no surprises.'],
  ['bi-cash-stack', 'Fair pricing', 'Transparent quotations and milestone based payments.'],
  ['bi-headset', 'Long-term support', 'We stay with you after launch with fast support.'],
];

function HeroTitle({ text }) {
  const parts = text.split(/(premium software)/i);
  return <h1>{parts.map((p, i) => (/premium software/i.test(p) ? <span className="gold" key={i}>{p}</span> : p))}</h1>;
}

/** Bento layout: one featured service, four compact ones, the rest in one even row. */
function ServicesBento({ services }) {
  const [first, ...rest] = services;
  if (!first) return null;
  const small = rest.slice(0, 4);
  const wide = rest.slice(4);
  const chips = (first.deliverables || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean).slice(0, 4);
  return (
    <div className="bento">
      <div className="card-x reveal bento-main">
        <div className="icon-box"><i className={`bi ${first.icon}`} aria-hidden="true" /></div>
        <span className="tag">Featured</span>
        <h3>{first.title}</h3>
        <p>{first.short_desc}</p>
        {chips.length > 0 && <div className="mb-3">{chips.map((c) => <span className="tag" key={c}>{c}</span>)}</div>}
        <Link className="link-more" to={`/services/${first.slug}`}>Learn more <i className="bi bi-arrow-right" /></Link>
      </div>
      {small.map((sv) => (
        <div className="card-x reveal bento-sm" key={sv.id}>
          <div className="icon-box"><i className={`bi ${sv.icon}`} aria-hidden="true" /></div>
          <h3>{sv.title}</h3><p>{sv.short_desc}</p>
          <Link className="link-more" to={`/services/${sv.slug}`}>Learn more <i className="bi bi-arrow-right" /></Link>
        </div>
      ))}
      {wide.length > 0 && (
        <div className="bento-extra" style={{ '--n': wide.length }}>
          {wide.map((sv) => (
            <div className="card-x reveal" key={sv.id}>
              <div className="icon-box"><i className={`bi ${sv.icon}`} aria-hidden="true" /></div>
              <h3>{sv.title}</h3><p>{sv.short_desc}</p>
              <Link className="link-more" to={`/services/${sv.slug}`}>Learn more <i className="bi bi-arrow-right" /></Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { s } = useSite();
  const { data, loading } = useApi('/home');
  useSeo({});
  const banners = (data && data.banners) || [];
  const hasBanners = banners.length > 0;
  // lets the transparent navbar switch to light text while it sits on top of a banner
  useEffect(() => {
    document.body.classList.toggle('hero-banner', hasBanners);
    return () => document.body.classList.remove('hero-banner');
  }, [hasBanners]);

  return (
    <>
      <section className={`hero${hasBanners ? ' has-banners' : ''}`}>
        {hasBanners && <BannerSlider banners={banners} />}
        <div className="orbs" aria-hidden="true"><i className="orb o1" /><i className="orb o2" /><i className="orb o3" /></div>
        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge-pill"><i className="bi bi-stars" /> Software House &middot; Sahiwal, Pakistan</span>
              <HeroTitle text={s('hero_title', 'We build premium software for ambitious businesses')} />
              <p className="lead">{s('hero_subtitle')}</p>
              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link to="/start-project" className="btn btn-gold btn-lg">Start a Project <i className="bi bi-arrow-right ms-1" /></Link>
                <Link to="/portfolio" className="btn btn-ghost btn-lg">View Our Work</Link>
              </div>
              <ul className="hero-ticks">
                {['Free consultation', 'Milestone payments', 'Support after launch'].map((t) => (
                  <li key={t}><i className="bi bi-check2" aria-hidden="true" />{t}</li>
                ))}
              </ul>
            </div>
            {!hasBanners && <div className="col-lg-5 d-none d-lg-block"><HeroTech /></div>}
          </div>
        </div>
      </section>

      <div className="container stats-band-wrap">
        <div className="stats-band">
          {[
            ['bi-rocket-takeoff', parseInt(s('stat_projects', 50), 10), '+', 'Projects delivered'],
            ['bi-emoji-smile', parseInt(s('stat_clients', 30), 10), '+', 'Happy clients'],
            ['bi-award', parseInt(s('stat_years', 5), 10), '+', 'Years experience'],
            ['bi-headset', 24, 'h', 'Reply time'],
          ].map(([ic, v, suf, label]) => (
            <div className="sb-item" key={label}>
              <span className="sb-icon"><i className={`bi ${ic}`} aria-hidden="true" /></span>
              <div><b><Counter value={v} suffix={suf} /></b><small>{label}</small></div>
            </div>
          ))}
        </div>
      </div>

      <div className="tech-strip">
        <p className="strip-label">Technologies we build with</p>
        <Loop className="marquee" speed={45}>
          {TECH.map((t) => <span key={t}><i className="bi bi-diamond-fill" aria-hidden="true" />{t}</span>)}
        </Loop>
      </div>

      {loading && !data ? <Loading /> : data && (
        <>
          <section className="section">
            <div className="container">
              <div className="sec-head reveal">
                <div>
                  <span className="eyebrow">What we do</span>
                  <h2 className="section-title">Services built around your growth</h2>
                  <p className="section-lead mb-0">From idea to launch and beyond, one team handles design, development and support.</p>
                </div>
                <Link to="/services" className="link-more">Explore all services <i className="bi bi-arrow-right" /></Link>
              </div>
              <ServicesBento services={data.services} />
            </div>
          </section>

          {data.products.length > 0 && (
            <section className="section section-alt">
              <div className="container">
                <div className="sec-head reveal">
                  <div><span className="eyebrow">Ready-made software</span><h2 className="section-title">Featured products</h2><p className="section-lead mb-0">Ready to install software for shops, committees and businesses, customised to your needs.</p></div>
                  <Link to="/products" className="link-more">All products <i className="bi bi-arrow-right" /></Link>
                </div>
                <div className="row g-4">{data.products.map((p) => <div className="col-md-6 col-lg-4" key={p.id}><ProductCard p={p} /></div>)}</div>
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section className="section" style={{ overflow: 'hidden' }}>
              <div className="container">
                <div className="sec-head reveal">
                  <div><span className="eyebrow">Selected work</span><h2 className="section-title">Projects we're proud of</h2><p className="section-lead mb-0">A few of the websites, apps and systems we have designed and built.</p></div>
                  <Link to="/portfolio" className="link-more">See all our work <i className="bi bi-arrow-right" /></Link>
                </div>
              </div>
              <Loop className="slider" speed={38}>
                {data.projects.map((p) => <div className="slide" key={p.id}><ProjectCard p={p} slide /></div>)}
              </Loop>
            </section>
          )}
        </>
      )}

      <Process />

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <div className="why-sticky reveal">
                <span className="eyebrow">Why {s('site_name', 'Sofnexa')}</span>
                <h2 className="section-title">A partner, not just a vendor</h2>
                <p className="section-lead">We build software that local businesses actually use every day, and we stay with you long after launch.</p>
                <Link to="/about" className="link-more">More about us <i className="bi bi-arrow-right" /></Link>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="why-list">
                {WHY.map(([ic, t, d], k) => (
                  <div className="why-item reveal" key={t}>
                    <div className="why-top"><span className="why-ic"><i className={`bi ${ic}`} aria-hidden="true" /></span><span className="why-n">0{k + 1}</span></div>
                    <h3>{t}</h3><p>{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-alt"><HomeFaq /></div>

      {data && data.posts.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="sec-head reveal">
              <div><span className="eyebrow">Insights</span><h2 className="section-title">From the blog</h2><p className="section-lead mb-0">Practical tips on software, websites and growing your business online.</p></div>
              <Link to="/blog" className="link-more">All articles <i className="bi bi-arrow-right" /></Link>
            </div>
            <div className="row g-4">{data.posts.map((p) => <div className="col-md-6 col-lg-4" key={p.id}><PostCard p={p} /></div>)}</div>
          </div>
        </section>
      )}

      <section className="section pt-0">
        <div className="container"><div className="cta reveal">
          <span className="cta-pill"><i className="bi bi-lightning-charge" aria-hidden="true" /> Let's talk</span>
          <h2 className="section-title">Have an idea? Let's build it together.</h2>
          <p className="section-lead mb-4">Tell us about your project and get a free consultation and quotation within 24 hours.</p>
          <Link to="/start-project" className="btn btn-gold btn-lg me-2">Start a Project</Link>
          <a href={waLink(s('whatsapp'), `Hello ${s('site_name', 'Sofnexa')}, I want to discuss a project.`)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg"><i className="bi bi-whatsapp me-1" /> WhatsApp us</a>
          {s('email') && <p className="mt-4 mb-0 muted">Or email us at <a href={`mailto:${s('email')}`}>{s('email')}</a></p>}
          <p className="cta-trust">Free quotation &middot; Milestone payments &middot; Support after launch</p>
        </div></div>
      </section>
    </>
  );
}
