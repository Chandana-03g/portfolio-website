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
    <footer className="py-6 border-t border-blue-100 
    bg-gradient-to-br from-blue-50 via-white to-blue-100">

      <div className="w-11/12 max-w-5xl mx-auto">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

          {/* Logo */}
          <Logo />

          {/* Links */}
          <div className="flex flex-col items-end gap-2 text-gray-700 text-sm">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="hover:text-blue-600 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-4 text-gray-600 text-sm">
          © {currentYear} Chandana P. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
