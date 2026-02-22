"use client";

import React from "react";
import Logo from "./Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Home", href: "#top" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#myprojects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer
      className="
        relative
        border-t border-[var(--border-main)]
        bg-[var(--bg-footer)]
        py-10
      "
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

          {/* Logo & Tagline */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm text-[var(--text-muted)] max-w-xs">
              Crafting scalable web experiences with clean design and
              modern technology.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm md:justify-center">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="
                  text-[var(--text-body)]
                  transition-colors duration-300
                  hover:text-[var(--accent)]
                "
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side Accent Block */}
          <div className="md:text-right space-y-4">
            <div className="w-10 h-[3px] bg-[var(--accent)] md:ml-auto rounded-full" />
            <p className="text-sm text-[var(--text-muted)]">
              Let’s build something meaningful together.
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-[var(--border-main)]" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--text-muted)]">
          <p>
            © {currentYear} Chandana P. All rights reserved.
          </p>

          <p className="text-[var(--text-body)]">
            Built with care.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;