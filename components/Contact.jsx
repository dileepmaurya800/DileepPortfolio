"use client";

import { useState } from "react";

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#065557" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);

const MailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#065557" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend wired up — just demonstrate a working handler.
    console.log("Contact form submitted:", form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" style={{ backgroundColor: "#065557" }}>
      <div className="section-header" style={{ padding: "50px 0 0 0" }}>
        <div className="container">
          <div className="row">
            <div className="col-12 wrapper">
              <h2>Contact Us</h2>
            </div>
          </div>
        </div>
      </div>
      <div className="section-content contact-form">
        <div className="container d-flex justify-content-center align-items-center">
          <div>
            <img
              src="https://cdn3d.iconscout.com/3d/free/thumb/free-short-hair-man-with-vr-9606389-7766934.png?f=webp"
              alt="Contact illustration"
            />
          </div>
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div className="form-group position-relative">
              <label htmlFor="formName" className="d-block">
                <i className="icon">
                  <UserIcon />
                </i>
              </label>
              <input
                type="text"
                id="formName"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-control form-control-lg thick"
                placeholder="Name"
              />
            </div>

            {/* E-mail */}
            <div className="form-group position-relative">
              <label htmlFor="formEmail" className="d-block">
                <i className="icon">
                  <MailIcon />
                </i>
              </label>
              <input
                type="email"
                id="formEmail"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="form-control form-control-lg thick"
                placeholder="E-mail"
              />
            </div>

            {/* Message */}
            <div className="form-group message">
              <textarea
                id="formMessage"
                name="message"
                value={form.message}
                onChange={handleChange}
                className="form-control form-control-lg"
                rows={7}
                placeholder="Message"
              ></textarea>
            </div>

            {/* Submit */}
            <div className="text-center">
              <button type="submit" className="btn btn-primary">
                Send message
              </button>
            </div>

            {sent && (
              <p className="text-center" style={{ marginTop: 15 }}>
                Thanks! Your message has been captured.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
