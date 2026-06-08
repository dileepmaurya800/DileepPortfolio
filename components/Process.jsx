import { Reveal, FxText } from "./Reveal";

const STEPS = [
  {
    title: "Specification",
    body: "Detailing volumes, delivery timelines, product specifications, and quality parameters.",
  },
  {
    title: "Sourcing & Allocation",
    body: "Engaging our verified producer network to secure allocation and confirm compliance.",
  },
  {
    title: "Execution & Clearing",
    body: "Structured commercial clearing, documentation audits, and zero-compromise logistics.",
  },
];

export default function Process() {
  return (
    <section className="section" id="process">
      <div className="section-inner">
        <div className="section-head">
          <Reveal as="span" className="eyebrow">
            Our Process
          </Reveal>
          <h2 className="heading-section">
            <FxText text="Airtight Execution, Every Stage" stagger={60} />
          </h2>
        </div>

        <div className="proc-list">
          {STEPS.map((step, i) => (
            <Reveal className="proc-row" key={step.title} delay={i * 80}>
              <span className="proc-num">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p className="body-text proc-desc">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
