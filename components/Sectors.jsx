import { Reveal, FxText } from "./Reveal";

const SECTORS = [
  {
    tag: "Sector 01",
    title: "Oil & Gas",
    body: "Active sourcing, contract structuring, and compliance navigation for crude oil, refined distillates, and specialized gas resources.",
  },
  {
    tag: "Sector 02",
    title: "Energy",
    body: "Providing global supply nodes with reliable energy allocations, managing transit risk and hedging credit exposures.",
  },
  {
    tag: "Sector 03",
    title: "Industrial Goods",
    body: "Established relationships across key trading zones, ensuring secure resource flows and structured commercial clearing.",
  },
  {
    tag: "Sector 04",
    title: "FMCG",
    body: "Providing global brands and commodity producers with deep local relationships and compliance structures to scale in high-growth networks.",
  },
];

const FMCG = [
  {
    name: "Southern Asia Hubs",
    body: "Leveraging trade routes to connect consumer products with high-demand distribution links across India and Southern Asia.",
  },
  {
    name: "CIS Regions",
    body: "Navigating regulatory standards and regional distributor pipelines to deliver consumer brands across CIS and Eastern European zones.",
  },
  {
    name: "Western Europe",
    body: "Our systems manage customs, distributor networking, warehousing logistics, and regional regulatory clearances to unlock high-growth networks.",
  },
];

export default function Sectors() {
  return (
    <section className="section sectors" id="sectors">
      {/* continuously drifting cloud layers */}
      <div className="cloud-layer" aria-hidden="true" />
      <div className="cloud-layer two" aria-hidden="true" />

      <div className="section-inner">
        <div className="section-head">
          <Reveal as="span" className="eyebrow">
            Operating Sectors &amp; Trading Hubs
          </Reveal>
          <h2 className="heading-section">
            <FxText text="Where Markets Connect" stagger={70} />
          </h2>
        </div>

        <div className="sector-grid">
          {SECTORS.map((s) => (
            <div className="sector-card" key={s.title}>
              <span className="tag">{s.tag}</span>
              <div>
                <h3 className="heading-sub">{s.title}</h3>
                <p className="body-text">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="fmcg-block">
          <Reveal as="span" className="heading-sub">
            FMCG Logistics — Market Access
          </Reveal>
          <div className="fmcg-grid">
            {FMCG.map((m, i) => (
              <Reveal className="fmcg-country" key={m.name} delay={i * 90}>
                <span className="name">{m.name}</span>
                <p className="body-text">{m.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
