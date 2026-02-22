"use client";

import React, { useState, useRef } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (
      !formData.get("name")?.trim() ||
      !formData.get("email")?.trim() ||
      !formData.get("message")?.trim()
    )
      return;

    setLoading(true);
    formData.append("access_key", "YOUR_ACCESS_KEY");

    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      e.target.reset();
    } catch {}

    setLoading(false);
  };

  return (
    <section id="contact" className="py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">

        {/* HEADING */}
     <div className="mb-16 relative">

  {/* MOBILE — Horizontal line */}
  <div className="flex items-center gap-3 md:hidden">
    <span className="w-8 h-[3px] bg-[var(--accent)] rounded-full" />
    <span className="text-sm tracking-[0.25em] uppercase text-[var(--accent)] font-medium">
      Contact
    </span>
  </div>

  {/* DESKTOP — Vertical line */}
  <div className="hidden md:flex items-start gap-6">
    
    {/* Vertical Line */}
    <span className="w-[3px] h-16 bg-[var(--accent)] rounded-full mt-2" />

    {/* Text Block */}
    <div>
      <span className="text-sm tracking-[0.25em] uppercase text-[var(--accent)] font-medium">
        Contact
      </span>

      <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[var(--text-heading)]">
        Let’s Build Something Meaningful
      </h2>
    </div>
  </div>

  {/* MOBILE Heading */}
  <h2 className="mt-6 text-3xl font-bold text-[var(--text-heading)] md:hidden">
    Let’s Build Something Meaningful
  </h2>

</div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <div className="space-y-8">

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-[var(--accent)] text-lg" />
                <span className="text-[var(--text-body)]">
                  chandana03g@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-[var(--accent)] text-lg" />
                <span className="text-[var(--text-body)]">
                  +91 7619632692
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-[var(--accent)] text-lg" />
                <span className="text-[var(--text-body)]">
                  Mangaluru, Karnataka
                </span>
              </div>
            </div>

            {/* SOCIAL ICONS (exact style you wanted) */}
            <div className="flex items-center gap-6 pt-6">
              <a
                href="https://github.com/Chandana-03g"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-body)] text-2xl transition-colors duration-300 hover:text-[var(--accent)]"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/chandana-p-662b70262/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-body)] text-2xl transition-colors duration-300 hover:text-[var(--accent)]"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:chandana03g@gmail.com"
                className="text-[var(--text-body)] text-2xl transition-colors duration-300 hover:text-[var(--accent)]"
              >
                <FaEnvelope />
              </a>
            </div>

          </div>

          {/* RIGHT SIDE — PROPER CARD */}
          <div
            className="
              bg-[var(--bg-card)]
              border border-[var(--border-main)]
              rounded-2xl
              p-8
            "
            style={{ boxShadow: "var(--shadow)" }}
          >
            <h3 className="text-xl font-semibold mb-8 text-[var(--text-heading)]">
              Send a Message
            </h3>

            <form onSubmit={onSubmit} className="space-y-6">

              <input
                ref={nameRef}
                type="text"
                name="name"
                placeholder="Your Name"
                className="
                  w-full px-4 py-3 rounded-full
                  bg-transparent
                  border border-[var(--border-main)]
                  text-[var(--text-body)]
                  placeholder:text-[var(--text-muted)]
                  focus:outline-none
                  focus:border-[var(--accent)]
                  transition-all duration-300
                "
              />

              <input
                ref={emailRef}
                type="email"
                name="email"
                placeholder="Your Email"
                className="
                  w-full px-4 py-3 rounded-full
                  bg-transparent
                  border border-[var(--border-main)]
                  text-[var(--text-body)]
                  placeholder:text-[var(--text-muted)]
                  focus:outline-none
                  focus:border-[var(--accent)]
                  transition-all duration-300
                "
              />

              <textarea
                ref={messageRef}
                name="message"
                rows="4"
                placeholder="Your Message..."
                className="
                  w-full px-4 py-3 rounded-xl
                  bg-transparent
                  border border-[var(--border-main)]
                  text-[var(--text-body)]
                  placeholder:text-[var(--text-muted)]
                  focus:outline-none
                  focus:border-[var(--accent)]
                  transition-all duration-300
                "
              />

              <button
                type="submit"
                disabled={loading}
                className="
                  w-full py-3 rounded-full
                  bg-[var(--btn-bg)]
                  border border-[var(--btn-border)]
                  text-[var(--btn-text)]
                  font-medium
                  transition-all duration-300
                  hover:shadow-[var(--btn-glow)]
                "
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;