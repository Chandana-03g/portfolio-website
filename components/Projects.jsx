"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FiArrowRight } from "react-icons/fi";

const projects = [
{
  title: "MealMap — Recipe Generation System",

  intro:
    "Generates complete recipes from user-provided ingredients using Generative AI.",

  overview:
    "A system that takes a list of ingredients as input and produces a fully structured recipe including quantities, step-by-step instructions, and preparation flow.",

  problem:
    "Users often have ingredients available but lack a clear way to convert them into a usable recipe. Existing platforms require fixed inputs and do not adapt to flexible ingredient combinations.",

  system:
    "The user provides a list of ingredients → the system sends a structured prompt to the Cohere API → the response is parsed into sections such as ingredients, quantities, and steps → the final recipe is rendered in a clean format and can be saved for later access.",

  solution:
    "Built a pipeline that converts unstructured AI output into a structured and readable recipe format, enabling real-time recipe generation from flexible inputs.",

  keyFeatures: [
    "Accepts dynamic ingredient input from user",
    "Generates complete recipes with quantities and instructions",
    "Parses AI output into structured sections",
    "Allows users to save and revisit recipes",
  ],

  challenges: [
    "Handling inconsistent AI response formats",
    "Designing prompts for predictable outputs",
    "Ensuring clean parsing of unstructured text",
  ],

  impact:
    "Transforms raw ingredients into usable recipes instantly, reducing decision time and improving usability.",

  tech: ["JavaScript", "Express.js", "Cohere API", "Tailwind CSS"],

  image: "/mealmap.png",
},
{
  title: "Mini LMS — Learning Management Platform",

  intro:
    "A full-stack system for course browsing, enrollment, and progress tracking.",

  overview:
    "A web-based LMS where users can authenticate, browse available courses, enroll, and track their learning progress with persistent data storage.",

  problem:
    "Learning platforms require managing users, courses, and progress simultaneously, ensuring that each user's data is stored and updated independently.",

  system:
    "User signs up / logs in → authentication is handled → user browses courses → selects and enrolls → progress is tracked per user → all data is stored and retrieved based on user identity.",

  solution:
    "Built a full-stack system that maintains user-specific state, enabling secure authentication, course enrollment, and persistent progress tracking.",

  keyFeatures: [
    "User authentication and session handling",
    "Course browsing and enrollment",
    "Per-user progress tracking",
    "Persistent data storage for each user",
  ],

  challenges: [
    "Maintaining user-specific data integrity",
    "Designing relationships between users and courses",
    "Handling state across sessions",
  ],

  impact:
    "Provides a structured learning workflow with persistent user data, demonstrating full-stack system design.",

  tech: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS"],

  image: "/lms.png",
},

 {
  title: "Diabetic Retinopathy Detection — Deep Learning System",

  intro:
    "Classifies retinal images into disease stages using deep learning with visual explanation.",

  overview:
    "A deep learning system that processes retinal fundus images and classifies them into 5 stages of diabetic retinopathy, with visual highlighting of affected regions.",

  problem:
    "Manual diagnosis of retinal images is slow and requires expertise, which can delay detection of vision-threatening conditions.",

  system:
    "User uploads retinal image → image is preprocessed → passed to trained deep learning model → model predicts disease stage → Grad-CAM generates heatmap highlighting affected regions → result is displayed and report can be downloaded.",

  solution:
    "Developed a transfer learning-based model using EfficientNet and integrated Grad-CAM to provide interpretable predictions.",

  keyFeatures: [
    "Classification into 5 disease stages",
    "Grad-CAM visualization of affected regions",
    "Image upload and prediction pipeline",
    "Downloadable result output",
  ],

  challenges: [
    "Handling imbalanced dataset (APTOS 2019)",
    "Ensuring model generalization",
    "Balancing accuracy with inference speed",
  ],

  impact:
    "Provides an interpretable diagnostic aid that highlights affected regions, improving usability of AI in medical analysis.",

  tech: ["PyTorch", "EfficientNet", "FastAPI", "React"],

  image: "/dr.png",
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
        border border-[var(--border-main)]/60
        shadow-[0_8px_24px_rgba(30,26,20,0.08)]
        hover:shadow-[0_16px_40px_rgba(30,26,20,0.12)]
        transition-all duration-300
      "
    >
      <div
        className={`h-[320px] ${
          big ? "lg:h-[480px]" : "lg:h-[220px]"
        } relative rounded-3xl overflow-hidden bg-[var(--bg-card)]`}
      >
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

        <div className="absolute inset-0 bg-black/35 md:group-hover:bg-black/25 transition duration-500" />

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
            <FiArrowRight />
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section
      id="myprojects"
      className="relative pt-24 pb-32 px-6 sm:px-10 md:px-16 lg:px-24 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <div className="mb-12 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[var(--accent)] rounded-full md:hidden" />
            <p className="text-[14px] md:text-[15px] italic tracking-widest text-[var(--accent)] font-medium z-10">
              My Projects
            </p>
          </div>

          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="hidden md:block bg-[var(--accent)] opacity-80 w-[2px] h-12 rounded-full" />
            <h2 className="text-[clamp(26px,4.5vw,42px)] font-extralight italic leading-tight text-[var(--text-heading)]">
             What I have worked on
            </h2>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">

          <div className="lg:col-span-3">
            <ProjectCard project={projects[1]} big />
          </div>

          <div className="lg:col-span-2 flex flex-col gap-6 lg:gap-8">
            <ProjectCard project={projects[0]} />
            <ProjectCard project={projects[2]} />
          </div>

        </div>

        {/* MODAL */}
<AnimatePresence>
  {selected && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[var(--bg-page)] overflow-y-auto"
    >

      {/* BACK BUTTON (BETTER UX THAN X) */}
      <button
        onClick={() => setSelected(null)}
        className="fixed top-6 left-6 z-50 text-sm text-[var(--accent)] font-medium"
      >
        ← Back to Projects
      </button>

      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-24">

        {/* TOP SECTION (IMAGE + TITLE SIDE BY SIDE) */}
<div className="grid md:grid-cols-2 gap-10 items-start mb-16">

  {/* LEFT — IMAGE + TECH */}
  <div>

    {/* IMAGE (CONTROLLED SIZE) */}
    <div className="rounded-xl overflow-hidden border border-[var(--border-main)] mb-4">
      <Image
        src={selected.image}
        alt={selected.title}
        width={600}
        height={380}
        className="w-full object-cover"
      />
    </div>

    {/* TECH STACK (NOW CORRECT POSITION) */}
    <div className="flex flex-wrap gap-2">
      {selected.tech.map((t, i) => (
        <span
          key={i}
          className="px-3 py-1 text-[11px] bg-[var(--btn-fill)] border border-[var(--border-main)]/40 rounded-full"
        >
          {t}
        </span>
      ))}
    </div>

  </div>


 {/* RIGHT — TITLE + OVERVIEW */}
<div>
  <h1 className="text-3xl font-semibold mb-4 text-[var(--text-heading)]">
    {selected.title}
  </h1>

  <p className="text-[var(--text-body)] leading-relaxed">
    {selected.overview}
  </p>
</div>

</div>

        {/* MAIN CONTENT */}
        <div className="space-y-12">

          {/* PROBLEM */}
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
              Problem
            </h3>
            <p className="text-[var(--text-body)] leading-relaxed">
              {selected.problem}
            </p>
          </div>

          {/* SOLUTION */}
          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
              Solution
            </h3>
            <p className="text-[var(--text-body)] leading-relaxed">
              {selected.solution}
            </p>
          </div>

          {selected.keyFeatures && (
  <div>
    <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
      Key Features
    </h3>
    <ul className="space-y-2 text-[var(--text-body)]">
      {selected.keyFeatures.map((item, i) => (
        <li key={i}>• {item}</li>
      ))}
    </ul>
  </div>
)}


          {/* APPROACH */}
          {selected.approach && (
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                Approach
              </h3>
              <ul className="space-y-2 text-[var(--text-body)]">
                {selected.approach.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* CHALLENGES */}
          {selected.challenges && (
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                Challenges
              </h3>
              <ul className="space-y-2 text-[var(--text-body)]">
                {selected.challenges.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
          )}

          {/* FEATURES + TECH */}
          <div className="grid md:grid-cols-2 gap-10">

          

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-[var(--btn-fill)] rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* IMPACT */}
          {selected.impact && (
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                Impact
              </h3>
              <p className="text-[var(--text-body)]">
                {selected.impact}
              </p>
            </div>
          )}

          {/* OUTPUT */}
          {selected.output && (
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] mb-3">
                Output
              </h3>
              <p className="text-[var(--text-body)]">
                {selected.output}
              </p>
            </div>
          )}

        </div>

      </div>
    </motion.div>
  )}
</AnimatePresence>

      </div>
    </section>
  );
}