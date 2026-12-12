/** Hero visual for the IT look: a software dashboard mockup with a terminal on top. Pure markup + CSS, no photos. */
const TILES = [
  ['Revenue', 'Rs. 4.2M', '+12%'],
  ['Invoices', '1,284', '+8%'],
  ['Collected', '96%', '+3%'],
];

const ROWS = [['Water', 82], ['Electricity', 64], ['Gas', 47]];

const TERM = [
  ['$ php artisan migrate', 21],
  ['✔ database ready', 19],
  ['$ npm run build', 15],
  ['✔ deployed in 2.4s', 21],
];

export default function HeroTech() {
  return (
    <div className="tech-visual" aria-hidden="true">
      <div className="dash">
        <div className="dash-bar"><span /><span /><span /><em>billing.sofnexa.app</em></div>
        <div className="dash-body">
          <div className="dash-side"><i className="on" /><i /><i /><i /><i /></div>
          <div className="dash-main">
            <div className="tiles">
              {TILES.map(([l, v, d]) => (
                <div className="tile" key={l}><small>{l}</small><b>{v}</b><u>{d}</u></div>
              ))}
            </div>
            <svg className="dash-chart" viewBox="0 0 300 90" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hcg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#10b981" stopOpacity=".45" />
                  <stop offset="1" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="area" d="M0 70 C30 60 45 30 75 38 C105 46 120 70 150 52 C180 34 195 12 225 22 C255 32 270 18 300 8 L300 90 L0 90Z" fill="url(#hcg)" />
              <path className="line" d="M0 70 C30 60 45 30 75 38 C105 46 120 70 150 52 C180 34 195 12 225 22 C255 32 270 18 300 8" fill="none" stroke="#10b981" strokeWidth="2" />
            </svg>
            <div className="dash-rows">
              {ROWS.map(([l, w]) => (
                <div className="drow" key={l}><span>{l}</span><div><i style={{ width: `${w}%` }} /></div><em>{w}%</em></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="term">
        <div className="term-dots"><span /><span /><span /></div>
        {TERM.map(([t, w], k) => (
          <div className={`tl ${t.startsWith('$') ? 'cmd' : 'ok'}`} key={t} style={{ '--w': `${w}ch`, '--d': `${0.6 + k * 1.3}s` }}>{t}</div>
        ))}
        <div className="tl cur" style={{ '--d': '5.8s' }}>$ <b /></div>
      </div>

      <div className="float-chip a"><i className="bi bi-shield-check" /><div><b className="d-block">Smart billing</b><small className="muted">Auto bills and invoices</small></div></div>
      <div className="float-chip b"><i className="bi bi-lightning-charge" /><div><b className="d-block">Live reports</b><small className="muted">Usage, payments, dues</small></div></div>
    </div>
  );
}
