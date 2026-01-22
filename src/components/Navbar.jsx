import { useEffect, useMemo, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { TSpan } from "./T";

export default function Navbar({ containerRef }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const observerRef = useRef(null);

  const items = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "about", label: "About" },
      { id: "services", label: "Services" },
      { id: "portfolio", label: "Projects" },
      { id: "testimonials", label: "Testimonials" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  // ✅ Dynamic nav height (mobile 64px, md+ 80px)
  const getNavOffset = () => (window.innerWidth >= 768 ? 80 : 64);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const yOffset = -getNavOffset();
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
    setOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, observerOptions);

    sections.forEach((section) => observerRef.current.observe(section));
    return () => observerRef.current?.disconnect();
  }, [items]);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] w-full">
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/90 backdrop-blur-md border-slate-200 shadow-md py-1"
            : "bg-white border-transparent py-3"
        }`}
      >
        <div className="w-full px-4 md:px-10 lg:px-16 flex items-center justify-between h-16 md:h-20">
          {/* Brand */}
          <button
            onClick={() => scrollToId("home")}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="NAJM Home"
          >
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-[#0A2635] text-white grid place-items-center font-bold text-xl transition-transform group-hover:scale-105">
              N
            </div>

            <div className="text-left">
              <TSpan
                containerRef={containerRef}
                className="block font-black tracking-tighter text-[#0A2635] text-lg md:text-xl"
              >
                {"NAJM"}
              </TSpan>

              <TSpan
                containerRef={containerRef}
                className="block text-[10px] md:text-[11px] tracking-[0.2em] text-slate-500 uppercase font-medium"
              >
                {"Care Beyond Compare"}
              </TSpan>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:block">
            <ul className="flex items-center lg:gap-2">
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToId(item.id)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                      active === item.id
                        ? "text-white bg-[#0A2635]"
                        : "text-slate-600 hover:text-[#0A2635] hover:bg-slate-100"
                    }`}
                  >
                    <TSpan containerRef={containerRef} className="inline">
                      {item.label}
                    </TSpan>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen((s) => !s)}
              className="p-2 rounded-lg text-[#0A2635] hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute w-full bg-white border-b border-slate-200 transition-all duration-300 ease-in-out shadow-xl ${
            open
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0 pointer-events-none"
          }`}
          style={{ top: "100%" }}
        >
          <ul className="flex flex-col p-4 gap-1">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToId(item.id)}
                  className={`w-full text-left px-6 py-4 rounded-xl text-base font-bold transition ${
                    active === item.id
                      ? "bg-slate-100 text-[#0A2635] border-l-4 border-[#0A2635]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <TSpan containerRef={containerRef} className="inline">
                    {item.label}
                  </TSpan>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
