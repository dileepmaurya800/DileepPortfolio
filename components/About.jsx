import { Reveal, FxText } from "./Reveal";

const GROUP = [
  "Twenty1Global Trading",
  "Twenty1Global Capital",
  "Twenty1Global Maritime",
  "Twenty1Global Group",
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <Reveal as="span" className="eyebrow">
          Twenty1Global Group
        </Reveal>

        <div className="about-grid">
          <div>
            <h2 className="heading-section" style={{ marginBottom: "2.5rem" }}>
              <FxText text="The Twenty1Global Standard" stagger={60} />
            </h2>
            <div className="about-copy">
              <Reveal as="p" className="body-intro" delay={80}>
                Twenty1Global Trading is an international commodity facilitator
                built on reliability, transparency, and structural depth. We
                coordinate high-value global resources, connecting supply nodes
                with key trading hubs through airtight execution at every stage
                of the trade cycle.
              </Reveal>
              <Reveal as="p" className="body-text" delay={160}>
                Headquartered in Dubai with a strategic presence in Geneva and
                Singapore. We leverage deep logistical depth, board-level risk
                management, and structured execution to connect critical
                resources with high-demand global markets.
              </Reveal>
            </div>
          </div>

          <Reveal delay={120}>
            <div className="group-list">
              {GROUP.map((name, i) => (
                <div className="group-item" key={name}>
                  <span className="name">{name}</span>
                  <span className="idx">
                    0{i + 1} / 0{GROUP.length}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
