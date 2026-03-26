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
  duration: "Dec 2025 – Present",
  role: "Web Development Intern",
  company: "Anave Enterprises LLP",
  location: "Remote",
  type: "Internship",

  description:
    "Contributed to frontend and backend development by building responsive interfaces, developing admin functionalities, and integrating APIs for seamless data flow.",

  achievements: [
    "Built responsive UI components and interactive animations using Next.js, TypeScript, Tailwind CSS, and GSAP",
    "Developed admin panel features with CRUD operations for efficient data management",
    "Designed and integrated REST APIs to connect frontend with backend systems",
    "Managed data flow and ensured consistency across different application modules"
  ],

  tech: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Node.js"]
}
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative pt-24 pb-32 px-6 sm:px-10 md:px-16 lg:px-24 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <div className="mb-12 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[var(--accent)] rounded-full md:hidden" />
            <p className="text-[12px] md:text-[11px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-[var(--accent)] font-light z-10">
              Experience
            </p>
          </div>

          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="hidden md:block bg-[var(--accent)] opacity-80 w-[2px] h-12 rounded-full" />
            <h2 className="text-[clamp(26px,4.5vw,42px)] font-extralight italic leading-tight text-[var(--text-heading)]">
              Work History
            </h2>
          </div>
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
  group
  relative
  flex-1
  bg-[var(--bg-card)]/90 backdrop-blur-[12px]
  border border-[var(--border-main)]
  rounded-2xl
  p-5 md:p-6
  overflow-hidden
  hover:border-[var(--accent)]
  hover:shadow-[var(--btn-glow)]
  "
  style={{ boxShadow: "var(--shadow)" }}
>

  {/* gradient blob on hover */}
  <div
    className="
    absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500
    bg-[radial-gradient(circle_at_20%_30%,var(--hover-strong),transparent_60%)]
    pointer-events-none
    "
  />

  {/* TOP ACCENT LINE */}
  <div className="absolute inset-x-0 top-0 h-[4px] bg-[var(--accent)] z-10" />

  {/* NUMBER BADGE */}
  <div
    className="
    absolute top-4 right-4
    w-9 h-9
    rounded-full
    bg-[var(--accent)]
    text-white
    flex items-center justify-center
    text-xs font-semibold
    shadow-md
    "
  >
    {String(exp.id).padStart(2, "0")}
  </div>

  {/* HEADER */}
  <div className="flex items-start gap-4">

    <div className="
      w-10 h-10
      rounded-xl
      bg-[var(--btn-fill)]
      flex items-center justify-center
      text-[var(--accent)]
      text-lg
    ">
      <FiBriefcase />
    </div>

    <div>
      <h3 className="text-lg font-semibold text-[var(--text-heading)]">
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
  <p className="mt-4 text-sm text-[var(--text-body)] leading-relaxed">
    {exp.description}
  </p>

  {/* ACHIEVEMENTS */}
  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-body)]">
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
  <div className="flex flex-wrap gap-2 mt-5">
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