// src/sections/Home.jsx
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TH1, TP } from "../components/T";

/** ✅ H1 TEXT MOTION (word-by-word) */
function AnimatedText({
  text,
  className = "",
  wordClassName = "",
  stagger = 0.035,
  delay = 0,
}) {
  const words = String(text).split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const word = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.span
      variants={container}
      initial="hidden"
      animate="visible"
      className={`inline-flex flex-wrap gap-x-[0.28em] overflow-hidden ${className}`}
      aria-label={text}
      role="text"
    >
      {words.map((w, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span variants={word} className={`inline-block ${wordClassName}`}>
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

const HeroButton = ({ children, variant = "primary", onClick, delay = 0 }) => {
  const styles =
    variant === "primary"
      ? "bg-amber-500 text-black hover:bg-amber-400"
      : "border border-white/20 text-white hover:bg-white/5";

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay + 0.4, duration: 0.5 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`px-8 py-4 text-[11px] font-black uppercase tracking-[0.25em] flex items-center justify-center gap-3 transition-all ${styles} clip-path-slant`}
      style={{ clipPath: "polygon(10% 0, 100% 0, 90% 100%, 0% 100%)" }}
    >
      {children}
    </motion.button>
  );
};

export default function Home({ containerRef }) {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };

  const lineVars = {
    hidden: { width: 0 },
    visible: { width: "100%", transition: { duration: 1.2, ease: "circOut" } },
  };

  const reveal = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-[#0F172A] text-white overflow-hidden flex items-center"
    >
      {/* 🔹 ARCHITECTURAL BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-px bg-white/[0.03] rotate-45" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-px bg-white/[0.03] -rotate-45" />

        <div className="absolute left-6 top-1/2 -translate-y-1/2 h-[70vh] w-px bg-white/10 hidden lg:flex flex-col justify-between py-10 items-center">
          <span className="text-[10px] font-mono rotate-90 text-white/30 tracking-[0.3em]">
            NAJM.SYS.001
          </span>
          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-[10px] font-mono rotate-90 text-white/30 tracking-[0.3em]">
            25.2048° N
          </span>
        </div>

        <div className="absolute top-24 right-12 w-32 h-32 border-t border-r border-white/10 hidden md:block" />
      </div>

      {/* 🔹 MAIN CONTENT */}
      <motion.div
        variants={containerVars}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full px-6 md:px-16 lg:px-24 max-w-[1600px] mx-auto py-32"
      >
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-8">
            {/* Header Tag */}
            <motion.div variants={reveal} className="flex items-center gap-4 mb-10">
              <span className="w-12 h-[2px] bg-amber-500" />
              <span className="text-[10px] font-mono text-amber-500 uppercase tracking-[0.5em] font-bold">
                Technical Execution / Dubai
              </span>
            </motion.div>

            {/* ✅ Huge Heading with TEXT MOTION applied */}
            <motion.div variants={reveal} className="mb-10">
              <TH1
                containerRef={containerRef}
                className="text-5xl sm:text-7xl md:text-8xl xl:text-9xl font-black uppercase tracking-tighter leading-[0.85] text-white"
              >
                {/* Line 1 */}
                <AnimatedText text="Engineered" />

                <br />

                {/* Line 2 with Gradient word motion */}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                  <AnimatedText text="Precision." />
                </span>
              </TH1>
            </motion.div>

            {/* Horizontal Line Break */}
            <motion.div variants={lineVars} className="h-px bg-white/10 mb-10" />

            <div className="grid md:grid-cols-2 gap-10 items-start">
              <motion.div variants={reveal}>
                <TP
                  containerRef={containerRef}
                  className="text-slate-400 text-sm md:text-base leading-relaxed font-light uppercase tracking-wide"
                >
                  NAJM provides elite HVAC and MEP infrastructure solutions across the UAE. We bridge
                  the gap between architectural design and technical site reality.
                </TP>
              </motion.div>

              <motion.div variants={reveal} className="flex flex-wrap gap-4">
                <HeroButton
                  onClick={() =>
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Book Inspection <ArrowUpRight size={18} />
                </HeroButton>
                <HeroButton
                  variant="outline"
                  onClick={() =>
                    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Capabilities
                </HeroButton>
              </motion.div>
            </div>
          </div>

          {/* 🔹 SIDEBAR STATS CARD (Laptop Only) */}
          {/* (still removed as in your code) */}
        </div>
      </motion.div>

      {/* 🔹 BOTTOM TECHNICAL STRIP */}
      <div className="absolute bottom-0 left-0 w-full p-6 border-t border-white/5 flex flex-wrap justify-between items-center gap-4 bg-[#0F172A]/80 backdrop-blur-md">
        <div className="flex gap-8">
          <div className="flex flex-col">
            <span className="text-xs font-mono text-amber-500">RES:</span>
            <span className="text-[10px] text-white/60">Dubai / UAE</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-mono text-amber-500">STAT:</span>
            <span className="text-[10px] text-white/60">Active Operative</span>
          </div>
        </div>

        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex items-center gap-3"
        >
          <span className="text-[9px] font-mono text-white/30 uppercase tracking-[0.5em]">
            Scroll to Navigate
          </span>
          <div className="w-12 h-px bg-white/20" />
        </motion.div>
      </div>
    </section>
  );
}
