import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "./data";
import { About, Hero, Projects, Skills, resumeAction } from "./components/SectionsA";
import { Achievements, Certifications, Coding, Contact, Education, Footer, Learning, Resume } from "./components/SectionsB";

export default function App() {
  const [light, setLight] = useState(() => localStorage.getItem("theme") === "light");
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => { document.documentElement.classList.toggle("light", light); localStorage.setItem("theme", light ? "light" : "dark"); }, [light]);
  useEffect(() => {
    const onS = () => setScrolled(scrollY > 30);
    addEventListener("scroll", onS, { passive: true }); onS();
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => { removeEventListener("scroll", onS); io.disconnect(); };
  }, []);
  useEffect(() => {
    let t: number;
    const h = (e: Event) => { setToastMsg((e as CustomEvent).detail); clearTimeout(t); t = window.setTimeout(() => setToastMsg(""), 4500); };
    addEventListener("toast", h);
    return () => removeEventListener("toast", h);
  }, []);
  // Highlight "Education"/"Contact" etc. for sub-sections that belong to a nav group.
  const group: Record<string, string> = { certifications: "education", achievements: "education", coding: "projects", learning: "education", resume: "contact" };
  const cur = group[active] ?? active;

  return (
    <div className="relative">
      <a href="#home" className="sr-only focus:not-sr-only fixed top-2 left-2 z-[120] bg-bg2 px-3 py-2 rounded">Skip to content</a>
      <motion.div style={{ scaleX: prog }} className="fixed top-0 left-0 right-0 h-0.5 z-[70] origin-left bg-gradient-to-r from-accent to-accent2" />

      <header className={`fixed top-0 inset-x-0 z-[60] transition-all duration-300 ${scrolled ? "bg-bg/70 backdrop-blur-xl border-b border-fg/10" : ""}`}>
        <div className="mx-auto max-w-6xl h-16 px-5 sm:px-8 flex items-center justify-between">
          <a href="#home" className="font-display text-xl font-bold" aria-label="Home">DP<span className="text-accent2">.</span></a>
          <nav aria-label="Primary" className="hidden lg:flex gap-1">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={`relative px-4 py-2 text-sm transition-colors ${cur === n.id ? "text-fg" : "text-muted hover:text-fg"}`}>
                {n.label}
                {cur === n.id && <motion.span layoutId="nav-dot" className="absolute left-1/2 -bottom-0.5 w-1 h-1 rounded-full bg-accent2 -translate-x-1/2" />}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => resumeAction("download")} className="hidden sm:inline-flex glass items-center gap-2 rounded-full px-4 min-h-10 text-sm hover:bg-fg/10"><Download className="w-4 h-4" /> Resume</button>
            <button onClick={() => setLight(!light)} aria-label="Toggle theme" className="glass w-10 h-10 rounded-full grid place-items-center">{light ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}</button>
            <button onClick={() => setMenu(true)} aria-label="Open menu" className="lg:hidden glass w-10 h-10 rounded-full grid place-items-center"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[75] bg-bg/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6">
            <button onClick={() => setMenu(false)} aria-label="Close menu" className="absolute top-3 right-5 glass w-11 h-11 rounded-full grid place-items-center"><X className="w-5 h-5" /></button>
            {navItems.map((n, i) => (
              <motion.a key={n.id} href={`#${n.id}`} onClick={() => setMenu(false)} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className={`font-display text-3xl py-1 ${cur === n.id ? "grad-text" : ""}`}>{n.label}</motion.a>
            ))}
            <button onClick={() => { setMenu(false); resumeAction("download"); }} className="glass rounded-full px-6 min-h-12 mt-4 inline-flex items-center gap-2"><Download className="w-4 h-4" /> Resume</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        <Hero /><About /><Skills /><Projects /><Education /><Certifications /><Achievements /><Coding /><Learning /><Resume /><Contact />
      </main>
      <div className="relative z-10"><Footer /></div>

      <AnimatePresence>
        {toastMsg && <motion.div role="status" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] glass bg-bg2/90 rounded-2xl px-5 py-3 text-sm max-w-[90vw]">{toastMsg}</motion.div>}
      </AnimatePresence>
    </div>
  );
}
