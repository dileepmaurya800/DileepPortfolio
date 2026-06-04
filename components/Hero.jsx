const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export default function Hero() {
  return (
    <section id="hero">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="container">
            <div className="row">
              <div className="col-12 wrapper">
                <h2 className="hero-title">
                  <strong style={{ color: "#31CD9D" }}>#1</strong> Video Game
                  Marketing Agency
                </h2>
                <p className="hero-text">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ea
                  soluta molestiae maiores.
                </p>
                <a href="#contact">
                  <button className="hero-cta">
                    Get started{" "}
                    <span>
                      <ArrowIcon />
                    </span>
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
