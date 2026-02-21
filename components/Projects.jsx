"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FiArrowRight } from "react-icons/fi";

const projects = [
  {
    title: "MealMap - Recipe Generator",
    intro: "AI-powered recipe generator using ingredient input.",
    description:
      "MealMap allows users to input available ingredients and generates structured recipes including quantities, preparation steps and cooking instructions.",
    problem:
      "Users struggle to decide what to cook with limited available ingredients.",
    solution:
      "Integrated Cohere AI API to dynamically generate structured recipes.",
    features: [
      "Ingredient-based recipe generation",
      "Structured cooking instructions",
      "AI API integration",
    ],
    image: "/mealmap.png",
    tech: ["HTML", "CSS", "ExpressJs", "JavaScript", "Cohere API"],
  },
  {
    title: "Mini Learning Management System",
    intro: "Full-stack LMS with authentication & progress tracking.",
    description:
      "A scalable LMS supporting authentication, enrollment, progress tracking and course management.",
    problem:
      "Managing structured learning and tracking student progress efficiently.",
    solution:
      "Built modular frontend with optimized Prisma + PostgreSQL backend.",
    features: [
      "Authentication & role management",
      "Course enrollment",
      "Progress tracking",
      "Optimized database queries",
    ],
    image: "/lms.png",
    tech: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],
    demo: "https://your-lms-demo-url.com",
  },
  {
    title: "Diabetic Retinopathy Detection",
    intro: "Deep learning model for DR stage classification.",
    description:
      "Developed EfficientNet-based model achieving 93% validation accuracy.",
    problem:
      "Manual DR screening is time-consuming and prone to delay.",
    solution:
      "Applied transfer learning with GradCAM visualization.",
    features: [
      "EfficientNet transfer learning",
      "GradCAM visualization",
      "FastAPI backend",
    ],
    image: "/dr.png",
    tech: ["PyTorch", "FastAPI", "EfficientNet", "React"],
  },
];

export default function Projects() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", handleEsc);

    document.body.style.overflow = selected ? "hidden" : "auto";

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [selected]);

  const ProjectCard = ({ project, big }) => (
    <motion.div
      onClick={() => setSelected(project)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
      className="
        relative group cursor-pointer rounded-3xl overflow-hidden
        focus:outline-none
        border border-[var(--border-main)]
      "
    >
      <div className={`h-[320px] ${big ? "lg:h-[480px]" : "lg:h-[220px]"} relative rounded-3xl overflow-hidden`}>

        {/* IMAGE */}
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="
            object-cover
            md:grayscale
            md:group-hover:grayscale-0
            md:group-hover:scale-105
            transition-all duration-700 ease-out
          "
        />

        {/* DARK LAYER */}
        <div className="absolute inset-0 bg-black/35 md:group-hover:bg-black/25 transition duration-500" />

        {/* OVERLAY */}
        <div className="
          absolute bottom-0 left-0 right-0
          p-6
          bg-gradient-to-t from-black/95 via-black/70 to-transparent
          md:translate-y-6 md:opacity-0
          md:group-hover:translate-y-0 md:group-hover:opacity-100
          transition-all duration-500
        ">

          <h3 className="text-white text-base lg:text-lg font-semibold mb-1">
            {project.title}
          </h3>

          <p className="text-white/80 text-xs mb-3">
            {project.intro}
          </p>

          <div className="flex flex-wrap gap-2 mb-3">
            {project.tech.slice(0, 3).map((tech, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs bg-white/10 text-white rounded-full backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm text-[var(--accent)] font-medium">
            <span>View Project</span>
            <FiArrowRight className="text-base" />
          </div>
        </div>

      </div>
    </motion.div>
  );

  return (
    <section
      id="myprojects"
      className="relative pt-20 pb-28 px-6 sm:px-10 md:px-16 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
     <div className="mb-20 relative">

  <div className="flex items-center gap-3 relative">
    <span className="w-8 h-[3px] bg-[var(--accent)] md:hidden rounded-full" />
    <span className="absolute -left-6 top-2 w-[3px] h-20 bg-[var(--accent)] rounded-full hidden md:block" />
    <span className="text-sm tracking-[0.25em] uppercase text-[var(--accent)] font-medium">
      My Projects
    </span>
  </div>

  <h2 className="mt-6 text-3xl md:text-2xl lg:text-3xl font-bold leading-[1.1] text-[var(--text-heading)] max-w-5xl">
    A curated collection of impactful and scalable projects.
  </h2>

</div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* BIG LEFT */}
          <div className="lg:col-span-3">
            <ProjectCard project={projects[1]} big />
          </div>

          {/* RIGHT STACK */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <ProjectCard project={projects[0]} />
            <ProjectCard project={projects[2]} />
          </div>

        </div>

        {/* ORIGINAL FULL MODAL */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md overflow-y-auto p-6"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.35 }}
                onClick={(e) => e.stopPropagation()}
              className="
relative w-full max-w-2xl mx-auto
bg-[var(--bg-card)]
rounded-3xl p-8
border border-[var(--border-main)]
shadow-[var(--shadow)]
dark:border-transparent
dark:shadow-[var(--card-glow)]
transition-all duration-300
"
              >
                <button
                  onClick={() => setSelected(null)}
                  className="
absolute top-4 right-4 z-50 text-2xl
text-[var(--text-muted)]
hover:text-[var(--accent)]
transition-colors duration-300
"
                >
                  <IoClose />
                </button>

                <div className="relative w-full h-56 rounded-xl overflow-hidden mb-8">
                  <Image
                    src={selected.image}
                    alt={selected.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <h3 className="text-2xl font-semibold text-[var(--text-heading)] mb-4">
                  {selected.title}
                </h3>

                <div className="flex flex-wrap gap-2 mb-6">
                  {selected.tech.map((tech, i) => (
                    <span
                      key={i}
                     className="
px-3 py-1 text-xs rounded-full
bg-[var(--btn-fill)]
text-[var(--accent)]
border border-[var(--border-main)]
dark:border-transparent
dark:shadow-[var(--btn-glow)]
"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

               {/* Description */}
<p className="text-[var(--text-body)] leading-relaxed mb-6">
  {selected.description}
</p>

{/* Problem */}
<div className="mb-6">
  <h4 className="text-sm font-semibold text-[var(--text-heading)] mb-2">
    Problem
  </h4>
  <p className="text-sm text-[var(--text-body)]">
    {selected.problem}
  </p>
</div>

{/* Solution */}
<div className="mb-6">
  <h4 className="text-sm font-semibold text-[var(--text-heading)] mb-2">
    Solution
  </h4>
  <p className="text-sm text-[var(--text-body)]">
    {selected.solution}
  </p>
</div>

{/* Key Features */}
<div>
  <h4 className="text-sm font-semibold text-[var(--text-heading)] mb-3">
    Key Features
  </h4>

  <ul className="space-y-2">
    {selected.features.map((feature, i) => (
      <li
        key={i}
        className="flex items-start gap-3 text-sm text-[var(--text-body)]"
      >
        <span className="w-2 h-2 bg-[var(--accent)] rounded-full mt-2" />
        {feature}
      </li>
    ))}
  </ul>
</div>

                {selected.demo && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  className="
mt-6 inline-block px-6 py-2.5 rounded-full
bg-[var(--btn-bg)]
text-[var(--btn-text)]
border border-[var(--btn-border)]
shadow-[var(--btn-glow)]
hover:scale-105
transition-all duration-300
"
                  >
                    View Demo
                  </a>
                )}

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}