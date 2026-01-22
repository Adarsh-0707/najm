import { useRef } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./sections/Home";
import About from "./sections/About";
import Services from "./sections/Services";
import Portfolio from "./sections/Portfolio";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";

export default function App() {
  const containerRef = useRef(null);

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-slate-900">
      <Navbar containerRef={containerRef} />
      <main>
        <Home containerRef={containerRef} />
        <About containerRef={containerRef} />
        <Services containerRef={containerRef} />
        <Portfolio containerRef={containerRef} />
        <Testimonials containerRef={containerRef} />
        <Contact containerRef={containerRef} />
      </main>
      <Footer containerRef={containerRef} />
    </div>
  );
}
