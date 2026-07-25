"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [showButton, setShowButton] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = (scrollTop / docHeight) * 100;

      setScrollProgress(progress);
      setShowButton(scrollTop > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {showButton && (
        <motion.button
          initial={{
            opacity: 0,
            scale: 0.5,
            y: 50,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            scale: 0.5,
            y: 50,
          }}
          transition={{
            duration: 0.3,
          }}
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="group fixed bottom-8 right-8 z-50 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-slate-900/80 backdrop-blur-xl shadow-[0_20px_50px_rgba(37,99,235,.30)] transition-all duration-300 hover:-translate-y-2 hover:border-blue-500"
        >
          {/* Hover Glow */}
          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />
          </div>

          {/* SVG Progress Ring */}
          <svg className="absolute inset-0 -rotate-90" width="56" height="56">
            <circle
              cx="28"
              cy="28"
              r="25"
              stroke="rgba(255,255,255,.12)"
              strokeWidth="3"
              fill="none"
            />
            <circle
              cx="28"
              cy="28"
              r="25"
              stroke="#38bdf8"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={157}
              strokeDashoffset={157 - (157 * scrollProgress) / 100}
            />
          </svg>

          {/* Arrow Icon */}
          <ArrowUp
            size={22}
            className="relative z-10 text-white transition-transform duration-300 group-hover:-translate-y-1"
          />

          {/* Tooltip */}
          <span className="absolute right-16 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-sm text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
            Back to Top
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}