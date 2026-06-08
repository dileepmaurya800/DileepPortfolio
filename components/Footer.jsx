const NAV = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "sectors", label: "Sectors" },
  { id: "process", label: "Process" },
  { id: "sustainability", label: "Sustainability" },
  { id: "contact", label: "Contact" },
];

const OFFICES = [
  { label: "Dubai", href: "mailto:info@twenty1global.com" },
  { label: "Geneva", href: "mailto:geneva@twenty1global.com" },
  { label: "Singapore", href: "mailto:singapore@twenty1global.com" },
];

export default function Footer() {
  const year = 2026;
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#home" className="nav-logo">
            TWENTY1GLOBAL
          </a>
          <p>Powering global trade where markets connect with precision.</p>
        </div>

        <div className="footer-nav">
          <div className="footer-col">
            <h4>Navigate</h4>
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h4>Offices</h4>
            {OFFICES.map((o) => (
              <a key={o.label} href={o.href}>
                {o.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {year} Twenty1Global Trading — All rights reserved.
        </span>
        <span>Oil &amp; Gas · Industrial Goods · Energy · FMCG</span>
      </div>
    </footer>
  );
}
