"use client";

import { motion } from "framer-motion";

const Strip = () => {
  const items = [
     "Computer Science",
    "Building Scalable Solution",
    "Open to Work",
    "Based in India",
    "Full-Stack Web Development",
  ];

  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-[var(--border-main)]/40 py-3 my-10">
      <motion.div
        className="flex gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 18,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {loop.map((item, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="text-[11px] tracking-[0.25em] uppercase text-[var(--text-muted)]">
              {item}
            </span>
            <span className="w-[3px] h-[3px] bg-[var(--accent)] rounded-full opacity-60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

export default Strip;