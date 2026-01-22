import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "../components/SectionWrapper";
import { Mail, MapPin, Phone, Globe, Send, CheckCircle2 } from "lucide-react";
import { TH3, TP } from "../components/T";

export default function Contact({ containerRef }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  const errors = useMemo(() => {
    const e = {};
    if (!form.name.trim()) e.name = "Engineering name is required";
    if (!form.email.trim()) e.email = "Project email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Invalid email format";
    if (!form.message.trim()) e.message = "Message cannot be empty";
    return e;
  }, [form]);

  const onSubmit = (ev) => {
    ev.preventDefault();
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(errors).length) return;

    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTouched({});
    setTimeout(() => setSent(false), 5000);
  };

  const onBlur = (k) => setTouched((s) => ({ ...s, [k]: true }));

  return (
    <SectionWrapper
      id="contact"
      eyebrow="05. Consultation"
      title="Engineering Your Vision"
      subtitle="Reach out to NAJM for technical consultations, project site visits, or tailored MEP/HVAC solutions in the UAE."
    >
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        
        {/* LEFT: THE FORM */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative p-8 md:p-10 bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-slate-200/50"
        >
          {/* Success Overlay */}
          <AnimatePresence>
            {sent && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 rounded-3xl bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2 font-serif italic">Request Received</h4>
                <p className="text-slate-500 text-sm">Our engineering team will review your message and contact you shortly.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <TH3 containerRef={containerRef} className="text-2xl font-bold text-[#0A2635] mb-8">
            Technical Service <span className="text-gold">Request</span>
          </TH3>

          <form className="space-y-6" onSubmit={onSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <Field
                label="Full Name"
                value={form.name}
                onChange={(v) => setForm((s) => ({ ...s, name: v }))}
                onBlur={() => onBlur("name")}
                error={touched.name ? errors.name : ""}
                placeholder="Ex: John Doe"
              />
              <Field
                label="Corporate Email"
                value={form.email}
                onChange={(v) => setForm((s) => ({ ...s, email: v }))}
                onBlur={() => onBlur("email")}
                error={touched.email ? errors.email : ""}
                placeholder="john@company.com"
              />
            </div>

            <div className="relative">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">Project Details</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm((s) => ({ ...s, message: e.target.value }))}
                onBlur={() => onBlur("message")}
                rows={4}
                className={`w-full rounded-xl border-b-2 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:bg-white focus:border-gold ${
                  touched.message && errors.message ? "border-rose-400" : "border-slate-100"
                }`}
                placeholder="Describe your HVAC or MEP requirements..."
              />
              {touched.message && errors.message && (
                <p className="mt-2 text-[10px] text-rose-600 font-bold uppercase tracking-tighter">{errors.message}</p>
              )}
            </div>

            <button 
              type="submit" 
              className="group relative w-full bg-[#0A2635] text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs overflow-hidden transition-all hover:bg-[#0d2e3f] hover:shadow-lg active:scale-[0.98]"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Dispatch Request <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-500 opacity-10" />
            </button>
          </form>
        </motion.div>

        {/* RIGHT: CONTACT DETAILS */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[2rem] bg-[#0A2635] text-white p-8 md:p-12 overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Background Grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'linear-gradient(rgba(199, 164, 90, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(199, 164, 90, 0.2) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
          />
          
          <div className="relative z-10 flex-1">
            <TH3 containerRef={containerRef} className="text-3xl font-serif italic mb-2">
              Technical <span className="text-gold not-italic font-sans font-black uppercase">HQ</span>
            </TH3>
            <TP containerRef={containerRef} className="text-slate-400 text-sm mb-10 border-l-2 border-gold pl-4">
              Our Dubai-based specialists are ready to support your infrastructure needs across the UAE.
            </TP>

            <div className="space-y-8">
              <Info icon={<MapPin size={20} />} label="Location" value="Dubai - United Arab Emirates" />
              <Info icon={<Mail size={20} />} label="Inquiries" value="care@najmcare.com" />
              <Info icon={<Globe size={20} />} label="Digital" value="www.najmcare.com" />
              <Info icon={<Phone size={20} />} label="Direct Line" value="+971 487 894 47" />
            </div>
          </div>

          <div className="relative z-10 mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <p className="text-xs text-slate-300 italic leading-relaxed">
              "Every project we undertake is governed by a commitment to engineering precision, strict safety compliance, and long-term asset value."
            </p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

// Helper Components
function Field({ label, value, onChange, onBlur, error, placeholder }) {
  return (
    <div className="w-full">
      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 block">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={`w-full rounded-xl border-b-2 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:bg-white focus:border-gold ${
          error ? "border-rose-400" : "border-slate-100"
        }`}
        placeholder={placeholder}
      />
      {error && <p className="mt-2 text-[10px] text-rose-600 font-bold uppercase tracking-tighter">{error}</p>}
    </div>
  );
}

function Info({ icon, label, value }) {
  return (
    <div className="group flex gap-5 items-center">
      <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-[#0A2635] transition-all duration-500 shadow-xl shadow-black/20">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold/60 mb-1">{label}</p>
        <p className="text-base font-medium text-white">{value}</p>
      </div>
    </div>
  );
}