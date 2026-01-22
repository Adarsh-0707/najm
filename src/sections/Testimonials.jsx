import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { TH3, TP } from "../components/T";
import { Quote, CheckCircle2, Building2, Warehouse, Hotel, ShoppingBag } from "lucide-react";

const testimonials = [
  {
    name: "Project Engineer",
    company: "Main Contractor – Dubai",
    text: "NAJM delivered disciplined execution and maintained quality control throughout. Site coordination was smooth and professional.",
    initials: "PE"
  },
  {
    name: "Facility Manager",
    company: "Commercial Building",
    text: "Fast response and dependable support. Their HVAC commissioning and follow-up were excellent for our high-rise project.",
    initials: "FM"
  },
  {
    name: "Client Rep",
    company: "Residential Dev",
    text: "Clear communication and professional workmanship. The team ensured safety and long-term reliability for our community.",
    initials: "CR"
  },
];

const sectors = [
  { name: "Hospitality & Hotels", icon: Hotel },
  { name: "Retail & Malls", icon: ShoppingBag },
  { name: "Corporate Offices", icon: Building2 },
  { name: "Industrial Facilities", icon: Warehouse },
];

export default function Testimonials({ containerRef }) {
  return (
    <SectionWrapper
      id="testimonials"
      eyebrow="04. Endorsements"
      title="Trusted for Execution"
      subtitle="Our reputation is built on engineering efficiency, safety compliance, and long-term value for every client."
    >
      {/* 1. TESTIMONIALS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.6 }}
            className="relative flex flex-col p-8 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
          >
            {/* Architectural Corner Bracket */}
            <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-slate-50 group-hover:border-gold transition-colors duration-500 rounded-tr-2xl" />
            
            <div className="mb-6 text-gold/30 group-hover:text-gold transition-colors duration-500">
              <Quote size={32} fill="currentColor" />
            </div>

            <TP containerRef={containerRef} className="text-slate-600 italic leading-relaxed mb-8 flex-1">
              {`“${t.text}”`}
            </TP>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
              <div className="w-10 h-10 rounded-full bg-[#0A2635] flex items-center justify-center text-gold text-xs font-bold">
                {t.initials}
              </div>
              <div>
                <TH3 containerRef={containerRef} className="text-sm font-bold text-slate-900">
                  {t.name}
                </TH3>
                <TP containerRef={containerRef} className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  {t.company}
                </TP>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 2. MARKET REACH DASHBOARD */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-20 rounded-[2rem] bg-[#0A2635] text-white p-8 md:p-12 relative overflow-hidden shadow-2xl"
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#C7A45A 0.5px, transparent 0.5px)', backgroundSize: '20px 20px' }} 
        />

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
              Industry Reach
            </div>
            <TH3 containerRef={containerRef} className="text-3xl font-serif italic mb-4">
              Trusted Across Key <span className="text-gold not-italic font-sans font-black">Sectors</span>
            </TH3>
            <TP containerRef={containerRef} className="text-slate-400 text-sm leading-relaxed max-w-md">
              NAJM delivers MEP and Fit-out solutions across specialized environments, from high-traffic retail malls to mission-critical industrial facilities.
            </TP>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sectors.map((sector) => (
              <div key={sector.name} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-[#0A2635] transition-all">
                  <sector.icon size={20} />
                </div>
                <span className="text-xs font-bold tracking-wide uppercase text-slate-200">
                  {sector.name}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom Trust Line */}
        <div className="mt-12 flex flex-wrap gap-6 items-center text-[10px] font-mono tracking-widest text-slate-500 uppercase border-t border-white/5 pt-8">
           <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-gold" /> Dubai Civil Defense Compliant</span>
           <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-gold" /> Municipality Standards</span>
           <span className="flex items-center gap-2"><CheckCircle2 size={12} className="text-gold" /> HSE Certified Works</span>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}