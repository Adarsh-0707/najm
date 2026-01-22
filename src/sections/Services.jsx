import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { TH3, TP, TLI } from "../components/T";
import { Snowflake, Fan, Droplets, Bolt, Flame, LayoutGrid, ArrowUpRight, CheckCircle2 } from "lucide-react";

const services = [
  { id: "01", title: "HVAC Installation", desc: "Expert setup of Split, Ducted & VRF systems engineered for maximum efficiency.", icon: Snowflake },
  { id: "02", title: "Chiller & Package Units", desc: "Heavy-duty cooling solutions including chillers and industrial packaged units.", icon: Fan },
  { id: "03", title: "Ventilation Systems", desc: "FAHU, FCU, and Fresh Air solutions for healthy, breathable indoor climates.", icon: Droplets },
  { id: "04", title: "Electrical Systems", desc: "Power distribution, lighting, and low-voltage systems compliant with UAE standards.", icon: Bolt },
  { id: "05", title: "Plumbing & Fire Safety", desc: "Integrated drainage, water supply, and certified fire fighting/alarm systems.", icon: Flame },
  { id: "06", title: "Ceiling & Fit-Out", desc: "Premium Gypsum and acoustic ceiling works with precision architectural finishing.", icon: LayoutGrid },
];

export default function Services({ containerRef }) {
  return (
    <SectionWrapper
      id="services"
      eyebrow="Capabilities"
      title="Precision Engineering for Every Vertical"
      subtitle="From design-aligned execution to testing and commissioning — NAJM delivers end-to-end technical excellence."
    >
      {/* 1. SERVICES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((s, idx) => (
          <ServiceCard key={s.title} {...s} index={idx} containerRef={containerRef} />
        ))}
      </div>

      {/* 2. TECHNICAL CAPABILITIES DASHBOARD */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 md:mt-24 overflow-hidden rounded-[2rem] bg-[#0A2635] border border-white/5 shadow-2xl"
      >
        <div className="relative p-8 md:p-12">
          {/* Decorative Blueprint Lines */}
          <div className="absolute top-0 right-0 w-32 h-32 border-t border-r border-white/10" />
          
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h4 className="text-gold text-xs font-bold tracking-[0.3em] uppercase mb-2">Technical Summary</h4>
              <p className="text-white text-2xl font-bold font-serif italic">Operational Scope & Specializations</p>
            </div>
            <div className="h-px flex-1 bg-white/10 mx-6 hidden lg:block" />
            <div className="text-slate-400 text-sm max-w-xs leading-relaxed">
              Standardized testing, commissioning, and AMC services for all installations.
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <BulletList
              title="HVAC Systems"
              containerRef={containerRef}
              items={["Ecology Units", "Kitchen Hoods", "HVAC Testing & AMC"]}
            />
            <BulletList
              title="MEP Solutions"
              containerRef={containerRef}
              items={["Electrical Systems", "Drainage Works", "ELV Infrastructure"]}
            />
            <BulletList
              title="Interior Works"
              containerRef={containerRef}
              items={["Modular Ceilings", "Fire-rated Works", "Acoustic Solutions"]}
            />
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}

function ServiceCard({ id, title, desc, icon: Icon, containerRef, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative flex flex-col p-8 rounded-3xl border border-slate-100 bg-white hover:bg-slate-50 transition-all duration-500 hover:shadow-xl hover:shadow-slate-200/50"
    >
      {/* Service Number */}
      <div className="absolute top-8 right-8 text-slate-200 font-mono text-sm font-bold group-hover:text-gold transition-colors">
        {id}
      </div>

      {/* Icon Container */}
      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-[#0A2635] mb-6 group-hover:bg-[#0A2635] group-hover:text-white transition-all duration-300">
        <Icon size={28} strokeWidth={1.5} />
      </div>

      <TH3 containerRef={containerRef} className="text-xl font-bold text-slate-900 mb-3">
        {title}
      </TH3>

      <TP containerRef={containerRef} className="text-slate-500 text-sm leading-relaxed mb-6">
        {desc}
      </TP>

      <div className="mt-auto pt-4 flex items-center gap-2 text-[#0A2635] font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        Details <ArrowUpRight size={14} />
      </div>

      {/* Hover Bottom Border */}
      <div className="absolute bottom-0 left-8 right-8 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
    </motion.div>
  );
}

function BulletList({ title, items, containerRef }) {
  return (
    <div className="space-y-4">
      <div className="text-white font-bold text-sm border-b border-white/10 pb-2">
        {title}
      </div>
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i} className="group flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold transition-colors">
              <CheckCircle2 size={12} className="text-gold group-hover:text-[#0A2635]" />
            </div>
            <TLI containerRef={containerRef} className="text-slate-300 text-sm group-hover:text-white transition-colors">
              {i}
            </TLI>
          </li>
        ))}
      </ul>
    </div>
  );
}