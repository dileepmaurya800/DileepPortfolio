import { Reveal, FxText } from "./Reveal";

const SERVICES = [
  {
    title: "Strategic Resource Acquisition",
    body: "We identify and procure high-quality energy resources and industrial goods from vetted global suppliers, ensuring supply security and pricing optimization.",
  },
  {
    title: "Trade Facilitation",
    body: "We offer institutional trade capability. From negotiation structure and customs clearing to maritime transit compliance, our systems secure seamless resource movements across major continents.",
  },
  {
    title: "Market Access & Hub Integration",
    body: "We provide specialized market access frameworks for Fast-Moving Consumer Goods (FMCG). Leveraging our local partnerships, trade links, and compliance expertise, we coordinate access to complex, high-volume consumer markets.",
  },
  {
    title: "Risk & Sustainability",
    body: "We integrate risk management, environmental compliance, and social responsibility directly into our core trading frameworks, safeguarding long-term capital and resource reliability.",
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="section-inner">
        <div className="section-head">
          <Reveal as="span" className="eyebrow">
            Services
          </Reveal>
          <h2 className="heading-section">
            <FxText text="Institutional Trade Capability" stagger={60} />
          </h2>
        </div>

        <div className="svc-grid">
          {SERVICES.map((s, i) => (
            <Reveal className="svc-card" key={s.title} delay={i * 90}>
              <span className="svc-num">0{i + 1}</span>
              <div>
                <h3 className="heading-sub">{s.title}</h3>
                <p className="body-text">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
