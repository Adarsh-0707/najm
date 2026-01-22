import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { TH3, TP, TSpan } from "./T";

export default function Footer({ containerRef }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200 bg-white">
      <div className="w-full px-4 md:px-10 lg:px-16 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
          {/* Brand */}
          <div className="flex-1 max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-[#0A2635] text-white grid place-items-center font-bold text-xl">
                N
              </div>

              <TH3
                containerRef={containerRef}
                className="font-black tracking-tighter text-[#0A2635] text-2xl"
              >
                {"NAJM"}
              </TH3>
            </div>

            <TP
              containerRef={containerRef}
              className="text-slate-600 text-base md:text-lg leading-relaxed"
            >
              {
                "We don’t just complete projects — we ensure long-term reliability and client satisfaction."
              }
            </TP>
          </div>

          {/* Contact info */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-6 sm:gap-12 lg:gap-4">
            <div className="flex items-center gap-3 text-slate-600 hover:text-[#0A2635] transition-colors">
              <Phone size={20} className="text-teal-600" />
              <TSpan containerRef={containerRef} className="font-medium">
                {"+971 487 894 47"}
              </TSpan>
            </div>

            <div className="flex items-center gap-3 text-slate-600 hover:text-[#0A2635] transition-colors">
              <Mail size={20} className="text-teal-600" />
              <TSpan containerRef={containerRef} className="font-medium">
                {"care@najmcare.com"}
              </TSpan>
            </div>

            <div className="flex items-center gap-3 text-slate-600">
              <MapPin size={20} className="text-teal-600" />
              <TSpan containerRef={containerRef} className="font-medium">
                {"Dubai - U.A.E."}
              </TSpan>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-slate-100" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4">
            <TP containerRef={containerRef}>
              {`© ${currentYear} NAJM Technical Services.`}
            </TP>

            <span className="hidden md:inline text-slate-300">|</span>

            <TP
              containerRef={containerRef}
              className="tracking-wide text-teal-700 uppercase text-[11px] font-bold"
            >
              {"Care Beyond Compare"}
            </TP>
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-[#0A2635] transition-colors">
              <TSpan containerRef={containerRef}>{"About"}</TSpan>
            </a>
            <a href="#services" className="hover:text-[#0A2635] transition-colors">
              <TSpan containerRef={containerRef}>{"Services"}</TSpan>
            </a>
            <a href="#contact" className="hover:text-[#0A2635] transition-colors">
              <TSpan containerRef={containerRef}>{"Contact"}</TSpan>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
