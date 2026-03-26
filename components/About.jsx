"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { FaJava } from "react-icons/fa";
import {
  FiCpu,
  FiTrendingUp,
  FiZap,
  FiLayers,
  FiArrowUpRight,
} from "react-icons/fi";
import { SiPostgresql, SiMongodb, SiJavascript } from "react-icons/si";

/* ── data ── */

const education = [
  {
    num: "01",
    year: "2022 – 2026",
    degree: "B.E in Computer Science",
    college: "Canara Engineering College",
    score: "CGPA 8.4",
  },
  {
    num: "02",
    year: "2020 – 2022",
    degree: "Pre-University (PCMC)",
    college: "St.Aloysius Pre-University College",
    score: "Percentage 91.3%",
  },
  {
    num: "03",
    year: "2019 – 2020",
    degree: "SSLC",
    college: "Sri Ramakrishna Eng.Med School",
    score: "Percentage 94.7%",
  },
];

const strengths = [
  {
    icon: FiCpu,
    name: "Problem Solving",
    desc: "Approaching every challenge with a first-principles mindset to build clean, logical solutions.",
  },
  {
    icon: FiTrendingUp,
    name: "Work Ethic",
    desc: "A high-ownership approach to learning and delivering, ensuring every task is seen through to completion.",
  },
  {
    icon: FiZap,
    name: "Quick Learner",
    desc: "Quickly internalizing new frameworks and tools to contribute effectively from day one",
  },
  {
    icon: FiLayers,
    name: "End-to-End Mindset (Full Stack)",
    desc: "Eager to build and maintain the entire application lifecycle, from UI to the database.",
  },
];

const certs = [
  {
    icon: SiPostgresql,
    name: "PostgreSQL",
    issuer: "Udemy",
    file: "/certificates/postgresql.pdf",
  },
  {
    icon: SiMongodb,
    name: "MongoDB",
    issuer: "MongoDB",
    file: "/certificates/mongodb.pdf",
  },
  {
    icon: FaJava,
    name: "Java",
    issuer: "IIT Bombay",
    file: "/certificates/java.pdf",
  },
  {
    icon: SiJavascript,
    name: "Web Development",
    issuer: "IBM SkillsBuild",
    file: "/certificates/webdevelopment.pdf",
  },
];

const TABS = ["Education", "Strengths", "Certificates"];

/* ── EDUCATION ── */
function EducationPanel() {
  const [open, setOpen] = useState(2);

  return (
    <div className="rounded-2xl border border-[var(--border-main)]/40 bg-[var(--bg-card)]/90 backdrop-blur-[10px] shadow-[var(--shadow)] overflow-hidden divide-y divide-[var(--border-main)]/40">
      {education.map((item, i) => (
        <div
          key={i}
          onClick={() => setOpen(open === i ? -1 : i)}
          className="group cursor-pointer"
        >
          <div className="flex justify-between px-6 py-5 transition-all duration-200 group-hover:bg-[linear-gradient(0deg,var(--btn-fill),transparent)]">
            <div className="flex gap-5 items-center">
              <span className="text-xs tracking-widest text-[var(--accent)] opacity-50">
                {item.num}
              </span>
              <div>
  <p className="text-[16px] font-semibold text-[var(--text-heading)]">
    {item.degree}
  </p>
  <p className="text-[13px] text-[var(--text-muted)]">
    {item.college}
  </p>
</div>
            </div>

            <div className="flex gap-4 items-center">
              <span className="text-[13px] text-[var(--text-muted)] hidden sm:block">
                {item.year}
              </span>
              <motion.span
                animate={{ rotate: open === i ? 45 : 0 }}
                className="text-[var(--accent)]"
              >
                +
              </motion.span>
            </div>
          </div>

          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <div className="px-6 pb-5 pt-2 flex justify-between">
                 

<span className="text-xs px-3 py-1 rounded-full bg-[var(--btn-fill)] text-[var(--accent)]">
  {item.score}
</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ── STRENGTHS ── */
function StrengthsPanel() {
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {strengths.map((item, i) => {
        const Icon = item.icon;

        return (
          <div
            key={i}
            className="
              relative group p-6 rounded-2xl overflow-hidden
              border border-[var(--border-main)]/40
              bg-[var(--bg-card)]/90 backdrop-blur-[12px]

              transition-all duration-300
              hover:border-[var(--accent)]
              hover:-translate-y-[4px]
              hover:shadow-[var(--btn-glow)]
            "
          >
            {/* gradient blob on hover */}
            <div
              className="
              absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500
              bg-[radial-gradient(circle_at_20%_30%,var(--hover-strong),transparent_60%)]
            "
            />

            <Icon className="relative text-[var(--accent)] text-lg mb-4 transition-transform group-hover:scale-110" />

            <p className="relative text-[16px] font-semibold text-[var(--text-heading)] mb-2">
              {item.name}
            </p>

            <p className="relative text-[14px] text-[var(--text-muted)] leading-relaxed">
              {item.desc}
            </p>
          </div>
        );
      })}
    </div>
  );
}

/* ── CERTIFICATIONS ── */
function CertsPanel() {
  return (
    <div className="flex flex-col gap-4">
      {certs.map((item, i) => {
        const Icon = item.icon;

        return (
          <a
            key={i}
            href={item.file}
            className="
              relative group flex justify-between items-center
              px-5 py-4 rounded-xl overflow-hidden
              border border-[var(--border-main)]/40
              bg-[var(--bg-card)]/90 backdrop-blur-[12px]

              transition-all duration-300
              hover:border-[var(--accent)]
              hover:shadow-[var(--btn-glow)]
              hover:translate-x-[4px]
            "
          >
            {/* gradient hover */}
            <div
              className="
              absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500
            bg-[radial-gradient(circle_at_80%_20%,var(--hover-strong),transparent_60%)]
            "
            />

            <div className="relative flex gap-4 items-center">
              <Icon className="text-[var(--accent)] text-lg transition-transform group-hover:scale-110" />
              <div>
                <p className="text-[15px] font-semibold text-[var(--text-heading)]">
                  {item.name}
                </p>
                <p className="text-[13px] text-[var(--text-muted)]">
                  {item.issuer}
                </p>
              </div>
            </div>

            <FiArrowUpRight className="relative text-[var(--text-muted)] transition-all group-hover:text-[var(--accent)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        );
      })}
    </div>
  );
}



  

/* ── MAIN ── */
export default function About() {
  const [tab, setTab] = useState(0);
  const ref = useRef(null);
  useInView(ref, { once: true });

  return (
    <section
      id="about"
      ref={ref}
      className="relative pt-24 pb-32 px-6 sm:px-10 md:px-16 lg:px-24 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* HEADING */}
        <div className="mb-12 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[var(--accent)] rounded-full md:hidden" />
            <p className="text-[14px] md:text-[15px] italic tracking-widest text-[var(--accent)] font-medium z-10">
              About Me
            </p>
          </div>

          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="hidden md:block bg-[var(--accent)] opacity-80 w-[2px] h-12 rounded-full" />
            <h2 className="text-[clamp(26px,4.5vw,42px)] font-extralight italic leading-tight text-[var(--text-heading)]">
              A developer just getting started.
            </h2>
          </div>

          {/* PARAGRAPH */}
          <p className="text-[16px] leading-[1.9] max-w-3xl text-[var(--text-body)]">
           Computer Science student and Full Stack enthusiast, specializing in building responsive web applications. I turn technical curiosity into functional, production-ready code.
          </p>
        </div>



        {/* FIXED TABS */}
        <div>
          <div className="inline-flex p-1 rounded-full bg-[var(--bg-card)] border border-[var(--border-main)]/50 mb-8 relative">
            {TABS.map((t, i) => (
              <button
                key={t}
                onClick={() => setTab(i)}
                className="relative px-5 py-2.5 text-[14px] font-medium rounded-full z-10"
              >
                {tab === i && (
                  <motion.div
                    layoutId="tab-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[var(--btn-glow)]"
                  />
                )}

                <span
                  className={`relative z-10 ${
                    tab === i
                      ? "text-[var(--btn-text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-heading)]"
                  }`}
                >
                  {t}
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {tab === 0 && <EducationPanel />}
              {tab === 1 && <StrengthsPanel />}
              {tab === 2 && <CertsPanel />}
            </motion.div>
          </AnimatePresence>



        </div>
      </div>
    </section>
  );
}
