"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap ,FaJava} from "react-icons/fa";

/* Clean consistent strength icons */
import {
  FiCpu,
  FiTrendingUp,
  FiZap,
  FiLayers
  
} from "react-icons/fi";

/* Proper certification tech icons */
import {
  SiPostgresql,
  SiMongodb,
  SiJava,
  SiJavascript
} from "react-icons/si";

const About = () => {
  const [activeView, setActiveView] = useState("timeline");

  useEffect(() => {
    const cycle = () => {
      setActiveView("timeline");
      setTimeout(() => setActiveView("strengths"), 8000);
      setTimeout(() => setActiveView("certifications"), 15000);
      setTimeout(() => cycle(), 22000);
    };
    cycle();
  }, []);

  const education = [
    {
      year: "2021",
      title: "Pre-University",
      place: "Science Stream",
      highlight: "Strong academic foundation",
    },
    {
      year: "2022",
      title: "Full Stack Web Development",
      place: "Tech Academy",
      highlight: "Project-Based Training",
    },
    {
      year: "2022 - 2026",
      title: "Bachelor of Computer Science",
      place: "Canara Engineering College",
      highlight: "CGPA: 8.4/10",
    },
  ];

  const strengths = [
    { name: "Analytical Thinking", icon: FiCpu },
    { name: "Hard Working", icon: FiTrendingUp },
    { name: "Fast Learner", icon: FiZap },
    { name: "Full Stack Development", icon: FiLayers },
  ];

  const certifications = [
    {
      name: "PostgreSQL",
      issuer: "Udemy",
      icon: SiPostgresql,
      link: "/certificates/aws.pdf",
    },
    {
      name: "MongoDB",
      issuer: "MongoDB",
      icon: SiMongodb,
      link: "/certificates/fullstack.pdf",
    },
    {
      name: "Java Programming",
      issuer: "IIT Bombay",
   icon: FaJava,
      link: "/certificates/java.pdf",
    },
    {
      name: "Web Development",
      issuer: "IBM SkillsBuild",
      icon: SiJavascript,
      link: "/certificates/dsa.pdf",
    },
  ];

  return (
    <section
      id="about"
      className="relative px-6 sm:px-10 md:px-16 lg:px-24 py-24 scroll-mt-24 about-slant-top"
    >
      <div className="max-w-6xl mx-auto">

        {/* Slight left shift */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start md:-ml-4 lg:-ml-8">

          {/* LEFT SIDE */}
       
<div className="space-y-12 relative">

  {/* Accent system */}
  <div className="relative">

    <div className="flex items-center gap-3 relative">
      
      {/* Horizontal line (mobile) */}
      <span className="w-8 h-[3px] bg-[var(--accent)] md:hidden rounded-full" />

      {/* Vertical line (desktop) */}
      <span className="absolute -left-6 top-2 w-[3px] h-20 bg-[var(--accent)] rounded-full hidden md:block" />

      {/* Label */}
      <span className="text-sm tracking-[0.25em] uppercase text-[var(--accent)] font-medium">
        About Me
      </span>
    </div>

    <h2 className="mt-6 text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1] text-[var(--text-heading)] max-w-xl">
      Crafting digital experiences with passion and precision
    </h2>

  </div>

  <p className="text-[var(--text-body)] leading-relaxed max-w-lg text-base md:text-lg">
    I’m a dedicated full stack developer focused on building scalable,
    high-performance digital solutions. With strong foundations in
    both frontend and backend technologies, I turn complex problems
    into intuitive and refined user experiences.
  </p>

</div>

          {/* RIGHT SIDE */}
          <div className="relative min-h-[520px] md:min-h-[520px] lg:h-[550px]">

            <AnimatePresence mode="wait">

              {/* ================= EDUCATION ================= */}
              {activeView === "timeline" && (
                <motion.div
                  key="timeline"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <h3 className="text-2xl font-semibold text-center mb-8 text-[var(--text-heading)]">
                    Education
                  </h3>

                  <div className="relative h-[420px]">

                    <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-full bg-[var(--border-main)]">
                      <motion.div
                        initial={{ height: "0%" }}
                        animate={{ height: "100%" }}
                        transition={{ duration: 3.5, ease: "easeInOut" }}
                        className="w-full bg-[var(--accent)] origin-top"
                      />
                    </div>

                    {education.map((item, index) => {
                      const isLeft = index % 2 === 0;
                      const delay = 0.6 + index * 0.7;
                      const topPosition =
                        `${(index / (education.length - 1)) * 80 + 10}%`;

                      return (
                        <div
                          key={index}
                          className="absolute w-full"
                          style={{ top: topPosition }}
                        >
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{
                              delay,
                              duration: 0.3,
                              type: "spring",
                              stiffness: 200,
                            }}
                            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 
                            w-10 h-10 bg-[var(--accent)] rounded-full 
                            flex items-center justify-center z-10 
                            border-4 border-[var(--bg-card)] shadow-md"
                          >
                            <FaGraduationCap className="text-white text-lg" />
                          </motion.div>

                          <motion.div
                            initial={{
                              scale: 0,
                              opacity: 0,
                              x: isLeft ? 50 : -50,
                            }}
                            animate={{ scale: 1, opacity: 1, x: 0 }}
                            transition={{
                              delay: delay + 0.15,
                              duration: 0.4,
                              type: "spring",
                              stiffness: 150,
                            }}
                            className={`absolute -translate-y-1/2 w-[calc(50%-35px)] ${
                              isLeft
                                ? "right-[calc(50%+35px)]"
                                : "left-[calc(50%+35px)]"
                            }`}
                          >
                          <div
  className="px-5 py-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)]"
  style={{ boxShadow: "var(--shadow)" }}
>
                              <span className="text-xs text-[var(--accent)] font-semibold">
                                {item.year}
                              </span>
                              <h4 className="text-sm font-semibold mt-1 text-[var(--text-heading)]">
                                {item.title}
                              </h4>
                              <p className="text-[var(--text-muted)] text-xs mt-1">
                                {item.place}
                              </p>
                              <p className="text-[var(--text-muted)] text-xs mt-1">
                                {item.highlight}
                              </p>
                            </div>
                          </motion.div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ================= STRENGTHS ================= */}
              {activeView === "strengths" && (
                <motion.div
                  key="strengths"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 pt-6"
                >
                  <h3 className="text-2xl font-semibold mb-8 text-center text-[var(--text-heading)]">
                    Strengths
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-8">
                    {strengths.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: index * 0.25,
                            duration: 0.5,
                          }}
                        className="flex items-center gap-4 p-5 rounded-xl
bg-[var(--bg-card)]
border border-[var(--border-main)]
transition-all duration-300
hover:-translate-y-2
hover:border-[var(--accent)]"
style={{ boxShadow: "var(--shadow)" }}
                        >
                          <Icon className="text-2xl text-[var(--accent)]" />
                          <span className="font-medium text-[var(--text-heading)]">
                            {item.name}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* ================= CERTIFICATIONS ================= */}
              {activeView === "certifications" && (
                <motion.div
                  key="certifications"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 pt-6"
                >
                  <h3 className="text-2xl font-semibold mb-12 text-center text-[var(--text-heading)]">
                    Certifications
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-8">
                    {certifications.map((item, index) => (
                      <motion.a
                        key={index}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: index * 0.15,
                          duration: 0.4,
                        }}
                       className="group relative p-6 rounded-2xl
bg-[var(--bg-card)]
border border-[var(--border-main)]
transition-all duration-300
hover:-translate-y-2
hover:border-[var(--accent)]"
style={{ boxShadow: "var(--shadow)" }}
                      >
                        <div className="relative z-10">
                          <div className="flex items-center gap-3 mb-2">
                            {item.icon && <item.icon className="text-[var(--accent)] text-xl" />}
                            <h4 className="font-semibold text-lg text-[var(--text-heading)]">
                              {item.name}
                            </h4>
                          </div>

                          <p className="text-sm text-[var(--text-muted)]">
                            {item.issuer}
                          </p>

                          <div className="mt-5 flex items-center text-sm text-[var(--accent)] font-medium opacity-0 group-hover:opacity-100 transition-all duration-300">
                            View Certificate →
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;