"use client";

import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiOutlineEye, HiOutlineDownload } from "react-icons/hi";

const Header = () => {
  const heroText = {
    name: "Chandana P",
    role: "Computer Science Student & Aspiring Developer",
    description: "Architecting the future through clean code and creative problem-solving. Focused on developing robust, end-to-end solutions that are as efficient as they are impactful.",
  };

  return (
    <>
      <section
        id="top"
        className="relative w-full min-h-[100dvh] pt-24 sm:pt-28 pb-16 sm:pb-20 flex border-b border-[var(--navbar-border)] hero-slant overflow-hidden"
      >
        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-20 bg-[var(--bg-hero)]" />

        {/* GRID TEXTURE */}
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-line)_1px,transparent_1px)] bg-[size:42px_42px] opacity-40" />

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 -z-10 bg-[var(--gradient-blue)] opacity-80" />

        {/* BLOBS */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[-20%] left-0 w-[300px] sm:w-[400px] md:w-[500px] h-[500px] bg-[var(--accent)] opacity-[0.06] blur-[120px] rounded-full" />
          <div className="absolute bottom-[-20%] right-0 w-[280px] sm:w-[350px] md:w-[420px] h-[420px] bg-[var(--accent)] opacity-[0.05] blur-[120px] rounded-full" />
        </div>

        {/* FLOATING DOTS */}
        <div className="absolute top-[28%] left-[8%] w-2 h-2 bg-[var(--accent)] rounded-full opacity-40 animate-pulse" />
        <div className="absolute bottom-[18%] left-[18%] w-1.5 h-1.5 bg-[var(--accent)] rounded-full opacity-30 animate-pulse" />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 my-auto py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* LEFT */}
            <div className="space-y-7 md:space-y-8 text-center md:text-left order-2 md:order-1">
              {/* NAME */}
              <h1 className="font-serif font-light italic tracking-tight leading-[1.1] md:leading-[1.05] pr-2 text-[clamp(2rem,6vw,6rem)] text-[var(--text-heading)]">
                <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--accent-hover)] bg-clip-text text-transparent">
                  Chandana
                </span>

                <span className="ml-2 text-[var(--text-heading)]">P</span>
              </h1>
              {/* ROLE */}
              <h3 className="text-[11px] sm:text-[12px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
                {heroText.role}
              </h3>

              {/* DIVIDER */}
              <div className="w-12 h-[2px] bg-[var(--accent)] mx-auto md:mx-0 opacity-60" />

              {/* DESCRIPTION */}
              <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.8] text-[var(--text-body)] max-w-2xl mx-auto md:mx-0">
                {heroText.description}
              </p>

              {/* BUTTONS */}
              <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 pt-2">
                <a
                  href="#myprojects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-4xl text-[14px] font-medium bg-[var(--accent)] text-white shadow-[var(--btn-glow)] hover:-translate-y-[2px] hover:scale-[1.03] transition"
                >
                  <HiOutlineEye className="w-4 h-4" />
                  View My Projects
                </a>

                <a
                  href="/Chandana_P.pdf"
                  download
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-4xl text-[14px] border border-[var(--navbar-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition"
                >
                  <HiOutlineDownload className="w-4 h-4" />
                  Download Resume
                </a>
              </div>

              {/* SOCIALS */}
              <div className="flex items-center gap-6 pt-4 justify-center md:justify-start text-xl">
                <a
                  href="https://github.com/Chandana-03g"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)] transition hover:scale-110"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/chandana-p-662b70262/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--accent)] transition hover:scale-110"
                >
                  <FaLinkedin />
                </a>

                <a
                  href="mailto:chandana03g@email.com"
                  className="hover:text-[var(--accent)] transition hover:scale-110"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex justify-center md:justify-end order-1 md:order-2">
              <div className="relative w-64 sm:w-72 md:w-80 lg:w-[360px] aspect-square rotate-[1.5deg] hover:rotate-0 transition duration-500">
                <div className="absolute -bottom-6 -right-6 w-14 h-14 border-2 border-[var(--accent)] rounded-full" />

                {/* GLOW */}
                <div className="absolute inset-0 rounded-full bg-[var(--accent)] opacity-10 blur-[50px]" />

                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute inset-[-18px] rounded-full border border-[var(--navbar-border)] opacity-25" />
                  <div className="absolute inset-[-10px] rounded-full border border-dashed border-[var(--accent)] opacity-30" />

                  {/* ROTATING DOT */}
                  <div className="absolute inset-[-10px] animate-spin-slow pointer-events-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[var(--accent)] rounded-full shadow-[0_0_8px_var(--accent)]" />
                  </div>

                  {/* IMAGE */}
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-[var(--bg-card)] border shadow-[var(--shadow)]">
                    <Image
                      src={assets.photo}
                      alt="Profile"
                      fill
                      className="object-cover object-top"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
