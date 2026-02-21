"use client";

import { motion } from "framer-motion";
import {
  FiCalendar,
  FiMapPin,
  FiBriefcase,
  FiCheckCircle
} from "react-icons/fi";

const experiences = [
  {
    id: 1,
    duration: "Jan 2023 – Present",
    role: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    type: "Full-time",
    description:
      "Leading development of enterprise-scale web applications serving 500K+ users.",
    achievements: [
      "Architected microservices reducing load time by 60%",
      "Led team delivering features 40% faster",
      "Improved CI/CD deployment frequency by 300%",
      "Mentored junior developers in production systems"
    ],
    tech: ["React", "Node.js", "AWS", "Docker", "PostgreSQL", "Redis"]
  }
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 px-6 sm:px-10 md:px-16 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">

        {/* HEADING */}
        <div className="mb-14 relative">
          <div className="flex items-center gap-3 relative">
            <span className="w-8 h-[3px] bg-[var(--accent)] md:hidden rounded-full" />
            <span className="absolute -left-6 top-2 w-[3px] h-20 bg-[var(--accent)] rounded-full hidden md:block" />
            <span className="text-sm tracking-[0.25em] uppercase text-[var(--accent)] font-medium">
              Experience
            </span>
          </div>

          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-[var(--text-heading)]">
            Work History
          </h2>
        </div>

        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="flex flex-col md:flex-row gap-8 items-start"
          >

            {/* LEFT DURATION CARD */}
            <div className="md:w-44 relative md:-mr-4 z-10">
              <div
                className="
                bg-[var(--bg-card)]
                border border-[var(--border-main)]
                rounded-xl
                p-4
                text-center
                "
                style={{ boxShadow: "var(--shadow)" }}
              >
                <div className="w-9 h-9 mx-auto mb-2 rounded-lg bg-[var(--btn-fill)] flex items-center justify-center text-[var(--accent)]">
                  <FiCalendar size={16} />
                </div>

                <p className="text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                  Duration
                </p>

                <p className="mt-1 text-sm font-semibold text-[var(--text-heading)]">
                  {exp.duration}
                </p>
              </div>
            </div>

            {/* MAIN CARD */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="
              relative
              flex-1
              bg-[var(--bg-card)]
              border border-[var(--border-main)]
              rounded-2xl
              p-6
              overflow-hidden
              "
              style={{ boxShadow: "var(--shadow)" }}
            >

              {/* TOP ACCENT LINE (Perfectly aligned) */}
              <div className="absolute inset-x-0 top-0 h-[4px] bg-[var(--accent)]" />

              {/* NUMBER BADGE */}
              <div className="
                absolute -top-3 -right-3
                bg-[var(--accent)]
                text-white
                text-xs
                font-semibold
                px-3 py-1
                rounded-lg
                shadow-md
              ">
                {String(exp.id).padStart(2, "0")}
              </div>

              {/* HEADER */}
              <div className="flex items-start gap-4">

                <div className="
                  w-11 h-11
                  rounded-xl
                  bg-[var(--btn-fill)]
                  flex items-center justify-center
                  text-[var(--accent)]
                  text-lg
                ">
                  <FiBriefcase />
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-semibold text-[var(--text-heading)]">
                    {exp.role}
                  </h3>

                  <p className="text-[var(--accent)] text-sm mt-1">
                    {exp.company}
                  </p>

                  <div className="flex items-center gap-3 mt-1 text-xs text-[var(--text-muted)]">
                    <div className="flex items-center gap-1">
                      <FiMapPin size={12} />
                      {exp.location}
                    </div>
                    <span>•</span>
                    <span>{exp.type}</span>
                  </div>
                </div>
              </div>

              {/* DESCRIPTION */}
              <p className="mt-5 text-sm text-[var(--text-body)] leading-relaxed">
                {exp.description}
              </p>

              {/* ACHIEVEMENTS */}
              <ul className="mt-5 space-y-3 text-sm text-[var(--text-body)]">
                {exp.achievements.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FiCheckCircle
                      size={16}
                      className="text-[var(--accent)] mt-0.5"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {/* TECH STACK */}
              <div className="flex flex-wrap gap-2 mt-6">
                {exp.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="
                    px-3 py-1 text-xs rounded-full
                    bg-[var(--skill-bg)]
                    text-[var(--skill-text)]
                    border border-[var(--skill-border)]
                    transition-all duration-300
                    hover:border-[var(--accent)]
                    hover:text-[var(--accent)]
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>

          </div>
        ))}
      </div>
    </section>
  );
}