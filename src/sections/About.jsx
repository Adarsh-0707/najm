import React from "react";
import SectionWrapper from "../components/SectionWrapper";
import { TH3, TP, TSpan, TH4 } from "../components/T";
import { Drill, HardHat, Ruler, Zap, ArrowUpRight } from "lucide-react";

export default function About({ containerRef }) {
  return (
    <SectionWrapper
      id="about"
      eyebrow="01. Company Profile"
      title="Precision in every detail."
      subtitle="Based in Dubai, NAJM is where engineering expertise meets flawless execution in HVAC, MEP, and interior technical solutions."
    >
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* LEFT: THE BLUEPRINT IMAGE (Col 5) */}
        <div className="lg:col-span-5 relative group">
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-yellow-500" />
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-slate-300" />

          <div className="relative overflow-hidden bg-slate-100 aspect-[3/4] rounded-sm">
            <div className="w-full h-full bg-slate-300 transition-transform duration-700 group-hover:scale-110 flex items-center justify-center text-slate-500 italic">
              <TSpan containerRef={containerRef} className="text-slate-600 italic">
                {"Project Showcase Photo"}
              </TSpan>
            </div>

            {/* Overlay Info Plate */}
            <div className="absolute bottom-0 left-0 w-full bg-[#0A2635]/90 backdrop-blur-md p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform">
              <div className="flex justify-between items-center">
                <div>
                  <TSpan
                    containerRef={containerRef}
                    className="block text-yellow-500 text-xs font-bold uppercase tracking-widest"
                  >
                    {"Headquarters"}
                  </TSpan>
                  <TSpan containerRef={containerRef} className="block text-sm font-medium">
                    {"Dubai, United Arab Emirates"}
                  </TSpan>
                </div>
                <div className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: THE CONTENT (Col 7) */}
        <div className="lg:col-span-7 lg:pl-12">
          <div className="max-w-xl">
            {/* ✅ Split heading into parts (no nested span inside TH3) */}
            <div className="text-4xl leading-tight">
              <TH3
                containerRef={containerRef}
                className="text-4xl font-light text-slate-900 leading-tight"
              >
                {"We build"}
              </TH3>

              <TH3
                containerRef={containerRef}
                className="text-4xl font-black text-[#0A2635] leading-tight"
              >
                {"infrastructure"}
              </TH3>

              <TH3
                containerRef={containerRef}
                className="text-4xl font-light text-slate-900 leading-tight"
              >
                {"that powers modern living."}
              </TH3>
            </div>

            <TP
              containerRef={containerRef}
              className="mt-6 text-slate-500 text-lg border-l-4 border-yellow-500 pl-6"
            >
              {
                "NAJM delivers technical excellence across the UAE. We specialize in the complex systems that make buildings functional, safe, and efficient."
              }
            </TP>
          </div>

          {/* GRID FEATURES (Bento Style) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            <FeatureItem
              containerRef={containerRef}
              icon={<Zap size={20} />}
              title="MEP Excellence"
              desc="Electrical, plumbing, and mechanical systems engineered for durability."
              dark
            />

            <FeatureItem
              containerRef={containerRef}
              icon={<Drill size={20} />}
              title="HVAC Systems"
              desc="Specialized cooling solutions for the Middle Eastern climate."
            />

            <FeatureItem
              containerRef={containerRef}
              icon={<Ruler size={20} />}
              title="Fit-out Works"
              desc="High-quality false ceilings and gypsum partitions for modern spaces."
            />

            <FeatureItem
              containerRef={containerRef}
              icon={<HardHat size={20} />}
              title="Compliance"
              desc="Strict adherence to Dubai Municipality and Civil Defense standards."
              highlight
            />
          </div>

          {/* BOTTOM BAR: MISSION STATEMENT */}
          
        </div>
      </div>
    </SectionWrapper>
  );
}

function FeatureItem({ containerRef, icon, title, desc, dark = false, highlight = false }) {
  return (
    <div
      className={`
        p-6 rounded-sm transition-all duration-300 border
        ${dark ? "bg-[#0A2635] text-white border-[#0A2635]" : "bg-white text-slate-900 border-slate-100"}
        ${highlight ? "border-yellow-500/50 shadow-lg shadow-yellow-500/5" : ""}
        hover:shadow-xl hover:-translate-y-1
      `}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${
          dark ? "bg-yellow-500 text-[#0A2635]" : "bg-slate-100 text-yellow-600"
        }`}
      >
        {icon}
      </div>

      <TH4
        containerRef={containerRef}
        className="font-bold text-sm uppercase tracking-widest mb-2"
      >
        {title}
      </TH4>

      <TP
        containerRef={containerRef}
        className={`text-xs leading-relaxed ${dark ? "text-slate-300" : "text-slate-500"}`}
      >
        {desc}
      </TP>
    </div>
  );
}
