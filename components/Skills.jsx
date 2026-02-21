import React from "react";
import { motion } from "framer-motion";

import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNextdotjs,
  SiGreensock,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGit,
  SiGithub,
} from "react-icons/si";

import { FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { TbBrandFramerMotion } from "react-icons/tb";

const skillsData = [
  {
    title: "Programming Languages",
    description: "Core languages used in development",
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
    ],
  },
  {
    title: "Frontend Development",
    description: "UI development and animations",
    skills: [
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <SiCss3 /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "React", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "GSAP", icon: <SiGreensock /> },
      { name: "Framer Motion", icon: <TbBrandFramerMotion /> },
    ],
  },
  {
    title: "Backend Development",
    description: "Server-side systems and APIs",
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      // { name: "Express.js", icon: <SiExpress /> },
      { name: "REST APIs", icon: <SiExpress /> },
    ],
  },
  {
    title: "Databases",
    description: "Data storage systems",
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
    ],
  },
  {
    title: "Developer Tools",
    description: "Workflow and version control tools",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "VS Code", icon: <VscVscode /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-24 scroll-mt-20 "
    >
      <div className="w-11/12 max-w-6xl mx-auto">

        {/* Side Heading Layout */}
   <div className="mb-20 relative">
  <div className="flex items-center gap-3">
    <span className="w-8 h-[3px] bg-[var(--accent)] md:hidden" />
    <span className="absolute -left-4 top-2 w-[3px] h-20 bg-[var(--accent)] hidden md:block" />
    
    <span className="text-sm tracking-[0.25em] uppercase text-[var(--accent)] font-medium">
      Technical Expertise
    </span>
  </div>

  <h2 className="mt-4 text-3xl md:text-3xl font-bold text-[var(--text-heading)]">
    A comprehensive overview of my technical skill set.
  </h2>
</div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {skillsData.map((category, index) => (
            <motion.div
              key={index}
        className="rounded-2xl p-8 text-left
bg-[var(--bg-card)]
border border-[var(--border-main)]
transition-all duration-300"
style={{ boxShadow: "var(--shadow)" }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 90,
                damping: 14,
                delay: index * 0.12,
              }}
              viewport={{ once: false, amount: 0.3 }}
              whileHover={{
                y: -6,
                scale: 1.015,
              }}
            >
              <h3 className="text-xl font-semibold mb-2 text-[var(--text-heading)]">
                {category.title}
              </h3>

              <p className="text-[var(--text-muted)] mb-6">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                   className="flex items-center gap-2 px-3 py-1.5 text-sm
rounded-full
bg-[var(--skill-bg)]
border border-[var(--skill-border)]
text-[var(--skill-text)]
transition-all duration-200"
                   whileHover={{
  scale: 1.04,
  borderColor: "var(--accent)",
}}
                  >
                    <span className="text-base text-[var(--accent)]">
                      {skill.icon}
                    </span>
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;