"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  SiJavascript, SiTypescript, SiHtml5, SiCss3,
  SiTailwindcss, SiNextdotjs, SiGreensock, SiExpress,
  SiMongodb, SiPostgresql, SiGit, SiGithub,
} from "react-icons/si";

import { FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { TbBrandFramerMotion } from "react-icons/tb";

const skillsData = [
  {
    title: "Languages",
    index: "01",
    skills: [
      { name: "Java", icon: <FaJava /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "TypeScript", icon: <SiTypescript /> },
    ],
  },
  {
    title: "Frontend",
    index: "02",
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
    title: "Backend",
    index: "03",
    skills: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "REST APIs", icon: <SiExpress /> },
    ],
  },
  {
    title: "Databases",
    index: "04",
    skills: [
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
    ],
  },
  {
    title: "Tooling",
    index: "05",
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "VS Code", icon: <VscVscode /> },
    ],
  },
];

const Skills = () => {

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <>
      <style>{`

      /* HEADING */

      .skills-heading{
        margin-bottom:80px;
        position:relative;
      }

      .skills-heading-top{
        display:flex;
        align-items:center;
        gap:14px;
        position:relative;
      }

      .skills-heading-top::before{
        content:"";
        position:absolute;
        left:-26px;
        top:0;
        width:3px;
        height:80px;
        background:var(--accent);
        border-radius:999px;
      }

      .skills-eyebrow{
        font-size:13px;
        letter-spacing:0.25em;
        text-transform:uppercase;
        color:var(--accent);
        font-weight:500;
      }

      .skills-title{
        margin-top:22px;
        font-size:clamp(2rem,4vw,2.6rem);
        font-weight:700;
        line-height:1.1;
        color:var(--text-heading);
        max-width:620px;
      }

      /* ACCORDION */

      .skill-row{
        border-bottom:1px solid var(--border-main);
        cursor:pointer;
        position: relative;
        overflow: hidden;
      }
      
      .skill-row::before {
        content: "";
        position: absolute;
        inset: 0;
        opacity: 0;
        transition: opacity 0.5s;
        background: radial-gradient(circle at 20% 30%, var(--hover-strong), transparent 60%);
        pointer-events: none;
        z-index: 0;
      }
      
      .skill-row:hover::before {
        opacity: 1;
      }

      .skill-row-header{
        display:grid;
        grid-template-columns:60px 1fr auto;
        gap:24px;
        align-items:center;
        padding:28px 0;
      }

      .row-num{
        font-size:12px;
        color:var(--text-muted);
        letter-spacing:0.1em;
      }

      .row-title{
        font-size:clamp(1.4rem,3vw,1.8rem);
        font-weight:700;
        transition:color .25s;
      }

      .skill-row:hover .row-title{
        color:var(--accent);
      }

      .row-toggle{
        width:32px;
        height:32px;
        border-radius:50%;
        border:1px solid var(--border-main);
        display:flex;
        align-items:center;
        justify-content:center;
        font-size:18px;
        color:var(--text-muted);
        transition:.2s;
      }

      .skill-row:hover .row-toggle,
      .skill-row.active .row-toggle{
        border-color:var(--accent);
        color:var(--accent);
        background:var(--btn-fill);
      }

      /* PILLS */

      .pills-grid{
        display:flex;
        flex-wrap:wrap;
        gap:12px;
        padding:0 0 32px 84px;
      }

      @media(max-width:768px){
        .pills-grid{
          padding-left:52px;
        }
      }

      @media(max-width:480px){
        .pills-grid{
          padding-left:40px;
          gap:8px;
        }
      }

      .pill{
        display:inline-flex;
        align-items:center;
        gap:8px;
        padding:9px 16px;
        border-radius:999px;
        border:1px solid var(--skill-border);
        background:var(--skill-bg);
        color:var(--skill-text);
        font-size:12px;
        letter-spacing:.05em;
        transition:.2s;
      }

      .pill:hover{
        border-color:var(--accent);
        background:var(--btn-fill);
      }

      .pill-icon{
        font-size:14px;
        color:var(--accent);
      }

      /* FOOTER */

      .skills-footer{
        margin-top:64px;
        display:flex;
        justify-content:space-between;
        align-items:center;
        flex-wrap:wrap;
        gap:16px;
      }

      .footer-line{
        font-size:11px;
        letter-spacing:.1em;
        color:var(--text-muted);
      }

      .footer-dot{
        width:6px;
        height:6px;
        background:var(--accent);
        border-radius:50%;
        animation:pulse 2s infinite;
      }

      @keyframes pulse{
        0%,100%{opacity:1;transform:scale(1)}
        50%{opacity:.4;transform:scale(.6)}
      }

      .count-badge{
        font-size:11px;
        border:1px solid var(--accent);
        padding:4px 12px;
        color:var(--accent);
        border-radius:999px;
        letter-spacing:.1em;
      }

      `}</style>

      <section id="skills" className="relative pt-24 pb-32 px-6 sm:px-10 md:px-16 lg:px-24 scroll-mt-24 overflow-hidden">

        <div className="max-w-6xl mx-auto">

        {/* HEADING */}
        <div className="mb-12 md:mb-14">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[var(--accent)] rounded-full md:hidden" />
            <p className="text-[12px] md:text-[11px] tracking-[0.3em] md:tracking-[0.35em] uppercase text-[var(--accent)] font-light z-10">
              Expertise
            </p>
          </div>

          <div className="flex items-center gap-4 mb-6 md:mb-8">
            <div className="hidden md:block bg-[var(--accent)] opacity-80 w-[2px] h-12 rounded-full" />
            <h2 className="text-[clamp(26px,4.5vw,42px)] font-extralight italic leading-tight text-[var(--text-heading)]">
              Technologies and tools I use to build modern digital products.
            </h2>
          </div>
        </div>

          {/* ACCORDION */}

          {skillsData.map((category, i) => {

            const isOpen = activeIndex === i;

            return (
              <motion.div
                key={i}
                className={`skill-row ${isOpen ? "active" : ""}`}
                initial={{opacity:0,x:-20}}
                whileInView={{opacity:1,x:0}}
                transition={{duration:.45,delay:i*.07}}
                viewport={{once:true}}
                onClick={()=>setActiveIndex(isOpen?null:i)}
              >

                <div className="skill-row-header">

                  <span className="row-num">
                    {category.index}
                  </span>

                  <span className="row-title">
                    {category.title}
                  </span>

                  <div className="row-toggle">

                    <motion.span
                      animate={{rotate:isOpen?45:0}}
                      transition={{duration:.25}}
                    >
                      +
                    </motion.span>

                  </div>

                </div>

                <AnimatePresence>

                  {isOpen && (

                    <motion.div
                      initial={{height:0,opacity:0}}
                      animate={{height:"auto",opacity:1}}
                      exit={{height:0,opacity:0}}
                      transition={{duration:.35}}
                      style={{overflow:"hidden"}}
                    >

                      <div className="pills-grid">

                        {category.skills.map((skill,j)=>(
                          <motion.span
                            key={j}
                            className="pill"
                            initial={{opacity:0,y:8}}
                            animate={{opacity:1,y:0}}
                            transition={{delay:j*.05}}
                          >
                            <span className="pill-icon">
                              {skill.icon}
                            </span>

                            {skill.name}
                          </motion.span>
                        ))}

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </motion.div>
            );

          })}

          {/* FOOTER */}

          <div className="skills-footer">

            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <div className="footer-dot"/>
              <span className="footer-line">
                Continuously expanding
              </span>
            </div>

            <span className="count-badge">
              17 SKILLS
            </span>

          </div>

        </div>

      </section>
    </>
  );
};

export default Skills;