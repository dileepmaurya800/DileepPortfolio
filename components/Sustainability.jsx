import { Reveal, FxText } from "./Reveal";

const PILLARS = [
  {
    label: "Community Reinvestment",
    body: "Fostering development within our sourcing hubs.",
  },
  {
    label: "Logistics Efficiency",
    body: "Optimizing sea routes to reduce carbon footprint per metric ton.",
  },
  {
    label: "Maritime Compliance",
    body: "Partnering exclusively with ocean carriers meeting strict emissions standards.",
  },
  {
    label: "Trade Compliance",
    body: "Airtight auditing of all transactional and customs structures.",
  },
];

export default function Sustainability() {
  return (
    <section className="section" id="sustainability">
      <div className="section-inner">
        <div className="section-head">
          <Reveal as="span" className="eyebrow">
            Sustainability
          </Reveal>
          <h2 className="heading-section" style={{ marginBottom: "2rem" }}>
            <FxText text="Responsible Resource Movement" stagger={60} />
          </h2>
          <Reveal as="p" className="body-intro" delay={120}>
            Minimizing ecological impact through logistically optimized transport
            routing and low-carbon maritime compliance.
          </Reveal>
        </div>

        <div className="sustain-grid">
          {PILLARS.map((p, i) => (
            <Reveal className="sustain-card" key={p.label} delay={i * 80}>
              <span className="label">{p.label}</span>
              <p className="body-text">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
