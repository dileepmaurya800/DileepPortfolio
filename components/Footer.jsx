export default function Footer() {
  return (
    <section id="footer">
      <div className="section-wrapper">
        <div className="info">
          <div className="container">
            <div className="row">
              <div className="col-12 col-lg-4">
                <div className="info-header logo">
                  <h2>LOGO</h2>
                </div>
                <div className="info-content">
                  <p>
                    Time is the essence in modern games: low ping, short reaction
                    time, lightning-fast download &amp; upload speed, you name it.
                    Here at GamerSEO, with our hand-crafted SEO services, our
                    marketing teams sell you time. Keep in touch, and see the exact
                    benefits of working with us.
                  </p>
                </div>
              </div>
              <div className="col-12 col-lg-4 d-lg-flex justify-content-lg-center">
                <div className="wrapper">
                  <div className="info-header d-flex flex-column justify-content-end align-items-center align-items-lg-start">
                    <div className="title">Useful Links</div>
                  </div>
                  <div className="info-content links">
                    <div className="text-item">
                      <a href="#services" style={{ color: "white" }}>
                        Services
                      </a>
                    </div>
                    <div className="text-item">
                      <a href="#" style={{ color: "white" }}>
                        Buy article
                      </a>
                    </div>
                    <div className="text-item">
                      <a href="#contact" style={{ color: "white" }}>
                        Contact
                      </a>
                    </div>
                    <div className="text-item pb-0">
                      <a href="#" style={{ color: "white" }}>
                        Blog
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
