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

const icon = (id) => `https://img.icons8.com/?size=80&id=${id}&format=png`;

const SERVICES = [
  {
    title: "seo audit",
    id: "7QBENrGpaLMB",
    color: "#56EDC3",
    text: "You can call us SEO Doctors - we’ll examine your website and give you a precise diagnosis of how to adjust, develop, and grow your gaming business...",
  },
  {
    title: "seo strategies",
    id: "pSKGjhit2j5J",
    color: "#69F0F7",
    text: "Let's talk about your audience targeting, goal, and budget! Even though SEO optimization takes time (often months or even years for a domain to Rank...",
  },
  {
    title: "high quality articles",
    id: "PyrI7GCv8LCv",
    color: "#EAC240",
    text: "To avoid Google’s beating for thin content or plagiarism, you need to fill your website with Helpful, High-Quality Articles written by Experts. We have vast experience...",
  },
  {
    title: "case studies",
    id: "ObuWtTlsoTj6",
    color: "#36BAEA",
    text: "Expect the unexpected. Be prepared. We’re offering you a few case studies explaining what we did and how - providing a thorough breakdown of the...",
  },
  {
    title: "competition analysis",
    id: "D0A1Afld5jac",
    color: "#F485EF",
    text: "SEO is all about competition. When ranking your page, Google checks the top SERP results to see how your website looks in comparison...",
  },
  {
    title: "marketing strategies",
    id: "2sgbSsEs7PlR",
    color: "#FD7813",
    text: "Game Marketing or Advertising? No problem! We can help your company grow on both the Internet and offline, as our expertise goes beyond media...",
  },
  {
    title: "seo consultation",
    id: "hTTzWSpAOgIV",
    color: "#6BD3EA",
    text: "No resources for a full audit, a detailed marketing strategy services, or digital advertising? Let’s have a quick consultation...",
  },
  {
    title: "link building",
    id: "xPX4qmtKvtBp",
    color: "#3CB1EB",
    text: "Quality Content is not enough to get you to the Top 10 in Google. Good backlinks are what you need! High-Quality Backlink is evidence for Google that your website...",
  },
  {
    title: "ppc campaign",
    id: "UNnue1nN3EPg",
    color: "#C9A74D",
    text: "Ok, so you dominate your niche with the best, complex SEO services. What’s left is digital advertising - the Pay Per Click Campaign (PPC)...",
  },
  {
    title: "social media",
    id: "UWNhN9bLYG1k",
    color: "#FFC183",
    text: "YouTube is not the only way millions of people worldwide spend their leisure time online, by a long shot. Social Media as Facebook, Twitter, Instagram, or Pintere...",
  },
  {
    title: "Youtube Marketing Consultation",
    id: "qLVB1tIe9Ts9",
    color: "#F82828",
    text: "Have you thought about marketing on YouTube, but you don't know where to start? We are happy to advise you on how to promote your brand using youtube.",
  },
  {
    title: "ux analysis",
    id: "98NGxToRnlUF",
    color: "#E5AD44",
    text: "It’s challenging to hold client’s attention, achieve their loyalty, and most of all, skyrocket sales if your website is heavy and counterintuitive. We can help you...",
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="section-wrapper">
        <div className="section-header">
          <div className="container">
            <div className="row">
              <div className="col-12 wrapper">
                <h2>Services We Can Help With</h2>
              </div>
            </div>
          </div>
        </div>
        <div className="container my-5">
          <div className="row">
            {SERVICES.map((s) => (
              <div className="col-md-4 service" key={s.title}>
                <div className="mb-3">
                  <img className="img-fluid" src={icon(s.id)} alt={s.title} />
                </div>
                <div className="description">
                  <div className="article-header mb-3">
                    <h3 className="text-normal">
                      <a className="title" href="#contact">
                        {s.title}
                      </a>
                    </h3>
                  </div>
                  <div className="article-description mb-4">
                    <div>
                      <p>{s.text}</p>
                    </div>
                  </div>
                  <div className="read-more">
                    <a href="#contact" style={{ color: s.color }}>
                      Read more <ArrowIcon />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
