// src/sections/Portfolio.jsx
import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { TH3 } from "../components/T";
import { MapPin, Calendar, ArrowUpRight, Plus } from "lucide-react";

import ScrollStack, { ScrollStackItem } from "../components/ScrollStack";

const projects = [
  { id: "P-01", name: "Dubai Hills Retail", tag: "HVAC + MEP", year: "2022", loc: "Dubai Hills Estate" },
  { id: "P-02", name: "Dubai Mall Expansion", tag: "False Ceiling", year: "2022", loc: "Downtown Dubai" },
  { id: "P-03", name: "Business Bay Tower", tag: "Electrical + Plumbing", year: "2021", loc: "Business Bay" },
  { id: "P-04", name: "Palm Jumeirah Villa", tag: "VRF / Ducted AC", year: "2022", loc: "Palm Jumeirah" },
  { id: "P-05", name: "JAFZA Logistics", tag: "Exhaust Systems", year: "2020", loc: "Jebel Ali" },
  { id: "P-06", name: "Dubai Marina Hotel", tag: "Ecology Units", year: "2019", loc: "Dubai Marina" },
];

export default function Portfolio({ containerRef }) {
  return (
    <SectionWrapper
      id="portfolio"
      eyebrow="03. Project Archive"
      title="Proven delivery across UAE sites"
      subtitle="Engineering excellence delivered across commercial, residential, and industrial environments in the UAE."
    >
      {/* ✅ Scroll stack wrapper */}
      <div className="relative">
        <ScrollStack
          useWindowScroll={true}
          itemDistance={32}         // ✅ smaller gap so it doesn't feel “zoomed out”
          itemStackDistance={18}    // ✅ smoother stacking spacing
          baseScale={0.96}          // ✅ IMPORTANT: prevents “small cards”
          itemScale={0.015}         // ✅ subtle scale per card
          stackPosition="35%"       // ✅ feels better on mobile too
          scaleEndPosition="14%"
          rotationAmount={0}
          blurAmount={0}
        >
          {projects.map((p, idx) => (
            <ScrollStackItem key={p.id} itemClassName="px-4 sm:px-6">
              {/* ✅ max width + responsive sizing */}
              <ProjectCard project={p} index={idx} containerRef={containerRef} />
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>

      {/* Footer label */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16 flex flex-col md:flex-row items-center justify-between border-t border-slate-200 pt-8 gap-4"
      >
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[8px] font-bold text-slate-400"
              >
                NA
              </div>
            ))}
          </div>
          <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
            Global Engineering Standards Compliant
          </span>
        </div>
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.2em]">
          Ref: NAJM-PROJ-LOG-2024
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

function ProjectCard({ project, index, containerRef }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="
        group relative mx-auto w-full
        max-w-[820px]             /* ✅ controls card width */
        bg-white overflow-hidden
        rounded-3xl border border-slate-100
        shadow-[0_18px_45px_rgba(2,6,23,0.12)]
      "
    >
      {/* ✅ responsive card height (prevents tiny card on mobile) */}
      <div className="relative h-[220px] sm:h-[260px] md:h-[300px] overflow-hidden bg-slate-100">
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
          <span className="px-2 py-1 bg-[#0A2635] text-white text-[10px] font-mono rounded-sm">
            {project.id}
          </span>
        </div>

        <div className="absolute inset-0 bg-slate-200 transition-transform duration-700 group-hover:scale-105 flex items-center justify-center text-slate-400 italic text-sm">
          Site Documentation Image
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2635] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
          <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <div className="flex items-center gap-2 text-[#C7A45A] mb-2">
              <Plus size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">
                Technical Specifications
              </span>
            </div>
            <p className="text-slate-200 text-xs leading-relaxed">
              Comprehensive {project.tag.toLowerCase()} implementation with strict adherence to Dubai Municipality standards.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 sm:p-7 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2 text-[#C7A45A]">
            <Calendar size={12} />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              {project.year}
            </span>
          </div>

          <div className="flex items-center gap-2 text-slate-400">
            <MapPin size={12} />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              {project.loc}
            </span>
          </div>
        </div>

        <TH3
          containerRef={containerRef}
          className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-[#0A2635] transition-colors leading-tight"
        >
          {project.name}
        </TH3>

        <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 italic">
            {project.tag}
          </span>
          <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 group-hover:border-[#0A2635] group-hover:text-[#0A2635] transition-all">
            <ArrowUpRight size={16} />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#C7A45A] group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
}
