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
const [status, setStatus] = useState("");

  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

 const onSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const name = formData.get("name")?.trim();
  const email = formData.get("email")?.trim();
  const message = formData.get("message")?.trim();

  // ✅ simple validation
  if (!name || !email || !message) {
    setStatus("Please fill all fields");
    return;
  }

  if (!email.includes("@")) {
    setStatus("Enter a valid email");
    return;
  }

  setLoading(true);
  setStatus("");

  // ✅ ENV KEY HERE
  formData.append(
    "access_key",
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY
  );

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      setStatus("Message sent successfully");
      e.target.reset();
    } else {
      setStatus("Something went wrong");
    }
  } catch {
    setStatus("Network error");
  }

  setLoading(false);
};

  return (
    <section id="contact" className="relative pt-24 pb-32 px-6 sm:px-10 md:px-16 lg:px-24 scroll-mt-24 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* HEADING */}
        {/* HEADING */}
        <div className="mb-12 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[var(--accent)] rounded-full md:hidden" />
            <p className="text-[12px] md:text-[11px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-[var(--accent)] font-light z-10">
              Contact
            </p>
          </div>

          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="hidden md:block bg-[var(--accent)] opacity-80 w-[2px] h-12 rounded-full" />
            <h2 className="text-[clamp(26px,4.5vw,42px)] font-extralight italic leading-tight text-[var(--text-heading)]">
              Let’s build something remarkable.
            </h2>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT SIDE */}
          <div className="space-y-10">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-[var(--accent)] text-lg" />
                <span className="text-[14px] leading-[1.9] text-[var(--text-body)] ">
                  chandana03g@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-[var(--accent)] text-lg" />
                <span className="text-[14px] leading-[1.9] text-[var(--text-body)] ">
                  +91 7619632692
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-[var(--accent)] text-lg" />
                <span className="text-[14px] leading-[1.9] text-[var(--text-body)] ">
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
    bg-[var(--bg-card)]/90 backdrop-blur-[12px]
    border border-[var(--border-main)]/40
    rounded-[22px]
    p-10
    shadow-[var(--shadow)]
  "
>
            <h3 className="text-lg italic font-light mb-8 text-[var(--text-heading)]">
              Send a message
            </h3>

            <form onSubmit={onSubmit} className="space-y-6">
              <input
                ref={nameRef}
                type="text"
                name="name"
                placeholder="Your Name"
              className="
  w-full px-4 py-3
  bg-[var(--bg-hero)]
  border border-[var(--border-main)]
  rounded-[10px]
  text-[14px] text-[var(--text-body)]
  placeholder:text-[var(--text-muted)]
  focus:outline-none
  focus:border-[var(--accent)]
  focus:bg-[var(--bg-card)]
  transition-all duration-300
"
              />

              <input
                ref={emailRef}
                type="email"
                name="email"
                placeholder="Your Email"
               className="
  w-full px-4 py-3
  bg-[var(--bg-hero)]
  border border-[var(--border-main)]
  rounded-[10px]
  text-[14px] text-[var(--text-body)]
  placeholder:text-[var(--text-muted)]
  focus:outline-none
  focus:border-[var(--accent)]
  focus:bg-[var(--bg-card)]
  transition-all duration-300
"
              />

              <textarea
                ref={messageRef}
                name="message"
                rows="4"
                placeholder="Your Message..."
               className="
  w-full px-4 py-3
  bg-[var(--bg-hero)]
  border border-[var(--border-main)]
  rounded-[10px]
  h-[120px]
  text-[14px] text-[var(--text-body)]
  placeholder:text-[var(--text-muted)]
  focus:outline-none
  focus:border-[var(--accent)]
  focus:bg-[var(--bg-card)]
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
              {status && (
  <p className="text-sm text-center mt-3 text-[var(--accent)]">
    {status}
  </p>
)}

            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
