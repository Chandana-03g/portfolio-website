"use client";

import React from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { HiOutlineEye, HiOutlineDownload } from "react-icons/hi";
import Button from "./Button";

const Header = () => {
  const heroText = {
    name: "Chandana P",
    role: "Computer Science Student & Aspiring Developer",
    description:
      "Passionate about creating innovative solutions through code.",
  };

  return (
    <section
  id="top"
  className="relative w-full min-h-screen flex items-center justify-center px-6 sm:px-10 md:px-16 lg:px-24  hero-slant"
>
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-20 bg-[var(--bg-page)]" />
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-blue)" }}
      />

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-14 items-center pt-28 md:pt-0">

        {/* LEFT SIDE */}
        <div className="space-y-6 text-center md:text-left order-2 md:order-1">

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--text-heading)]">
            Hi, I'm{" "}
            <span className="text-[var(--accent)]">
              {heroText.name}
            </span>
          </h1>

          <h3 className="text-lg sm:text-xl lg:text-2xl text-[var(--text-muted)]">
            {heroText.role}
          </h3>

          <p className="text-[var(--text-body)] max-w-xl mx-auto md:mx-0">
            {heroText.description}
          </p>

          {/* BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 pt-4">
            <Button href="#myprojects" icon={<HiOutlineEye />} className="w-full sm:w-auto">
              View My Projects
            </Button>
            
            <a
              href="/Chandana_P.pdf"
              download
              className="w-full sm:w-auto px-7 py-3 rounded-full flex items-center justify-center gap-2
              font-medium
              transition-all duration-300
              bg-[var(--btn-secondary-bg)]
              text-[var(--btn-secondary-text)]
              border border-[var(--btn-secondary-border)]
              hover:shadow-[var(--btn-glow)]
              hover:-translate-y-1"
            >
              Download Resume
              <span className="text-xl">
            <HiOutlineDownload className="w-5 h-5 text-[var(--btn-secondary-text)]" />


              </span>
            </a>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-6 pt-6 justify-center md:justify-start">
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

        {/* RIGHT SIDE IMAGE */}
        <div className="flex justify-center md:justify-end relative order-1 md:order-2">
          <div className="relative w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-88 lg:w-80 lg:h-[400px] xl:w-88 xl:h-[430px]">

            <div className="absolute -top-10 -left-10 w-44 h-44 bg-[var(--accent)] opacity-25 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[var(--accent)] opacity-20 rounded-full blur-3xl -z-10" />

            <div className="absolute -bottom-6 -right-6 w-16 h-16 border-2 border-[var(--accent)] rounded-full z-10" />

            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[var(--border-main)] shadow-[var(--shadow)] bg-[var(--bg-card)] z-20">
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
    </section>
  );
};

export default Header;
