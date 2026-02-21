"use client";

import { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion, AnimatePresence } from "framer-motion";

export default function Logo() {
  const word = "Chandana";
  const [typedCount, setTypedCount] = useState(0);
  const [showDot, setShowDot] = useState(false);

  return (
    <div>
      <h1
        className="
          text-4xl font-bold
          text-[var(--text-heading)]
          transition-colors duration-300
          leading-none
        "
        style={{ minWidth: "10ch" }}
      >
        <span className="inline-block">
          <Typewriter
            words={[word]}
            typeSpeed={200}
            deleteSpeed={150}
            delaySpeed={2000}
            cursor={false}
            loop={true}
            onType={() => {
              setTypedCount((prev) => {
                const newCount = prev + 1;
                if (newCount === word.length) {
                  setTimeout(() => setShowDot(true), 150);
                }
                return newCount;
              });
            }}
            onDelete={() => {
              setShowDot(false);
              setTypedCount(0);
            }}
          />
        </span>

        {/* Proper Period Dot */}

<AnimatePresence>
  {showDot && (
    <motion.span
      key="dot"
      className="
        inline-block
        w-1.5 h-1.5
        rounded-full
        bg-[var(--accent)]
        ml-1
        align-baseline
        relative top-[2px]
      "
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      exit={{ scale: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
      }}
    />
  )}
</AnimatePresence>

      </h1>
    </div>
  );
}
