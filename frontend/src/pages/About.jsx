import { Link } from 'react-router-dom';
import { Counter, PageHero } from '../components/ui.jsx';
import { useSite } from '../context.jsx';
import { useSeo } from '../seo.jsx';

const SKILLS = [['Laravel & PHP', 95], ['Web Frontend (React, Bootstrap, Tailwind)', 90], ['Mobile Apps (Flutter)', 80], ['MySQL & Database Design', 92], ['UI/UX Design', 85], ['SEO & Performance', 82]];
const STEPS = [
  ['Discover', 'We learn your business, goals and users, then define scope and timeline.'],
  ['Design', 'Wireframes and luxury UI mockups you approve before any code is written.'],
  ['Develop', 'Agile sprints with regular demos so you see progress every week.'],
  ['Launch & Support', 'Testing, deployment, training and ongoing maintenance after go-live.'],
];

export default function About() {
  const { s } = useSite();
  const site = s('site_name', 'Sofnexa');
  useSeo({
    title: `About ${site} | Software House in Sahiwal`,
    description: `Meet ${site}, a software house at Jogi Chowk, Sahiwal. Learn about our experience, skills and the process we use to deliver websites, apps and ERP systems.`,
    crumb: 'About us',
  });
  const stats = [[parseInt(s('stat_projects', 50), 10), '+', 'Projects delivered'], [parseInt(s('stat_clients', 30), 10), '+', 'Happy clients'], [parseInt(s('stat_years', 5), 10), '+', 'Years of experience'], [24, 'h', 'Average response time']];

  return (
    <>
      <PageHero title="About Us" lead="A passionate team turning business ideas into reliable, beautiful software." />
      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6 reveal">
              <span className="eyebrow">Who we are</span>
              <h2 className="section-title">Software craftsmanship from the heart of Sahiwal</h2>
              <p className="muted">{site} is a software house based at Jogi Chowk, Sahiwal. We help startups, shops, schools, clinics and growing companies replace manual work with software that is fast, secure and a pleasure to use.</p>
              <p className="muted">We combine luxury-grade design with solid engineering. Every project is handled by a dedicated team with clear milestones, honest communication and support that continues after launch.</p>
              <Link to="/start-project" className="btn btn-gold mt-2">Work with us</Link>
            </div>
            <div className="col-lg-6 reveal">
              <div className="row g-3">
                {stats.map(([n, sfx, l]) => (
                  <div className="col-6" key={l}><div className="card-x text-center"><div className="price" style={{ fontSize: '2.4rem' }}><Counter value={n} suffix={sfx} /></div><span className="muted">{l}</span></div></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="text-center mb-5 reveal"><span className="eyebrow">Skills</span><h2 className="section-title">Our expertise</h2></div>
          <div className="row g-4">
            {SKILLS.map(([k, v]) => (
              <div className="col-md-6 reveal" key={k}>
                <div className="d-flex justify-content-between"><b>{k}</b><span className="text-warning">{v}%</span></div>
                <div className="progress mt-2" style={{ height: 8, background: 'var(--line)' }}><div className="progress-bar" style={{ width: `${v}%`, background: 'var(--accent)' }} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="text-center mb-5 reveal"><span className="eyebrow">How we work</span><h2 className="section-title">Our working process</h2><p className="section-lead">A simple, transparent process that keeps you in control.</p></div>
          <div className="row g-4">
            {STEPS.map(([t, d], i) => (
              <div className="col-md-6 col-lg-3" key={t}><div className="card-x reveal"><div className="step-no">0{i + 1}</div><h3 className="mt-2">{t}</h3><p className="mb-0">{d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section pt-0"><div className="container"><div className="cta reveal">
        <h2 className="section-title">Ready to start?</h2><p className="section-lead mb-4">Share your requirements and we will send a free quotation.</p>
        <Link to="/contact" className="btn btn-gold btn-lg">Contact us</Link>
      </div></div></section>
    </>
  );
}
