"use client";

import React, { useState, useRef } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: "" });
  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false,
  });

  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();

  const shake = (ref) => {
    if (!ref.current) return;
    ref.current.classList.remove("animate-shake");
    void ref.current.offsetWidth;
    ref.current.classList.add("animate-shake");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const newErrors = {
      name: !formData.get("name").trim(),
      email: !formData.get("email").trim(),
      message: !formData.get("message").trim(),
    };

    setErrors(newErrors);

    if (newErrors.name) shake(nameRef);
    if (newErrors.email) shake(emailRef);
    if (newErrors.message) shake(messageRef);

    if (newErrors.name || newErrors.email || newErrors.message) return;

    setLoading(true);
    formData.append("access_key", "YOUR_ACCESS_KEY");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        e.target.reset();
        setPopup({ show: true, message: "Message sent successfully!" });
      } else {
        setPopup({ show: true, message: "Message not sent. Try again." });
      }
    } catch {
      setPopup({
        show: true,
        message: "Something went wrong. Try again later.",
      });
    }

    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative py-28 scroll-mt-20 overflow-hidden"
    >
     
      <div className="w-11/12 max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-6 tracking-tight">
          Get In <span className="text-blue-600">Touch</span>
        </h2>

        <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto text-lg">
          I'm open to opportunities, collaborations, and meaningful conversations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">

          {/* LEFT SIDE */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 tracking-wide">
              Let’s Connect
            </h3>

            <p className="text-gray-600 mb-10 leading-relaxed">
              Feel free to reach out for collaborations, projects,
              or professional discussions.
            </p>

            <div className="space-y-8">

              {/* Contact Items */}
              {[
                {
                  icon: FaEnvelope,
                  label: "Email",
                  value: "chandana03g@gmail.com",
                },
                {
                  icon: FaPhoneAlt,
                  label: "Phone",
                  value: "+91 7619632692",
                },
                {
                  icon: FaMapMarkerAlt,
                  label: "Location",
                  value: "Mangaluru, Karnataka",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-5 group">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl 
                  bg-blue-50 text-blue-600 
                  shadow-sm border-2 border-blue-100 
                  group-hover:bg-blue-600 group-hover:text-white 
                  transition-all duration-300">
                    <item.icon className="text-xl" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{item.label}</p>
                    <p className="text-gray-600">{item.value}</p>
                  </div>
                </div>
              ))}

            </div>

            {/* Social Icons */}
            <div className="flex gap-5 mt-10">
              {[FaGithub, FaLinkedin, FaTwitter].map((Icon, i) => (
                <a
                  key={i}
                  href={
                    i === 0
                      ? "https://github.com/Chandana-03g"
                      : i === 1
                      ? "https://www.linkedin.com/in/chandana-p-662b70262/"
                      : "https://x.com/ChandanaP03"
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-full 
                  bg-white border-2 border-gray-200 shadow-sm
                  text-gray-700 transition-all duration-300
                  hover:bg-blue-600 hover:text-white hover:-translate-y-1 hover:shadow-lg"
                >
                  <Icon className="text-xl" />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="bg-white p-10 rounded-3xl shadow-lg border border-gray-200">

            <h3 className="text-xl font-semibold mb-8 tracking-wide">
              Send a Message
            </h3>

            <form onSubmit={onSubmit} className="space-y-6">

              <input
                ref={nameRef}
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full px-5 py-3 border-2 border-gray-300 rounded-full 
                focus:outline-none focus:ring-2 focus:ring-blue-500 
                focus:border-transparent transition-all duration-200"
              />

              <input
                ref={emailRef}
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full px-5 py-3 border-2 border-gray-300 rounded-full 
                focus:outline-none focus:ring-2 focus:ring-blue-500 
                focus:border-transparent transition-all duration-200"
              />

              <textarea
                ref={messageRef}
                name="message"
                rows="4"
                placeholder="Your Message..."
                className="w-full px-5 py-3 border-2 border-gray-300 rounded-2xl 
                focus:outline-none focus:ring-2 focus:ring-blue-500 
                focus:border-transparent transition-all duration-200"
              />

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-full text-white font-medium 
                transition-all duration-300
                bg-[var(--btn-bg)]
                border-2 border-[var(--btn-border)]
                hover:shadow-[var(--btn-glow)]
                hover:-translate-y-1
                ${
                  loading ? "opacity-50 cursor-not-allowed" : ""
                }`}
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
