import { Reveal, FxText } from "./Reveal";
import Globe3D from "./Globe3D";

const OFFICES = [
  {
    city: "Dubai",
    role: "Headquarters",
    lines: ["Marina Plaza, Suite 2902, Dubai Marina", "Dubai, United Arab Emirates"],
    email: "info@twenty1global.com",
  },
  {
    city: "Geneva",
    role: "Operational Hub",
    lines: ["Rue du Rhône 14, 1204 Geneva", "Switzerland"],
    email: "geneva@twenty1global.com",
  },
  {
    city: "Singapore",
    role: "Operational Hub",
    lines: ["Singapore 049315", "Singapore"],
    email: "singapore@twenty1global.com",
  },
];

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-inner">
        <div className="contact-top">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <Reveal as="span" className="eyebrow">
              Global Presence
            </Reveal>
            <h2 className="heading-section" style={{ marginBottom: "1.6rem" }}>
              <FxText text="Get In Touch" stagger={80} />
            </h2>
            <Reveal as="p" className="body-text" delay={120}>
              We operate from the world&rsquo;s most critical financial and
              commercial junctions — Dubai, Geneva, and Singapore — providing
              continuous coverage across major time zones.
            </Reveal>
          </div>

          <Reveal className="contact-globe" delay={120}>
            <Globe3D />
          </Reveal>
        </div>

        <div className="contact-grid">
          {OFFICES.map((o, i) => (
            <Reveal className="office-card" key={o.city} delay={i * 90}>
              <span className="city">{o.city}</span>
              <span
                className="tag"
                style={{
                  display: "block",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "var(--color-text-muted)",
                  marginBottom: "1.2rem",
                }}
              >
                {o.role}
              </span>
              <address>
                {o.lines.map((line) => (
                  <span key={line} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </address>
              <a className="mail" href={`mailto:${o.email}`}>
                {o.email}
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="contact-cta" delay={120}>
          <a className="btn-primary" href="mailto:info@twenty1global.com">
            Start a Conversation
          </a>
        </Reveal>
      </div>
    </section>
  );
}
