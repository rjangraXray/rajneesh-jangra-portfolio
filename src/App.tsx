import { useState, useEffect } from "react";
import { Brain, ArrowUp, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Sub-components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Projects from "./components/Projects";
import GraphicDesign from "./components/GraphicDesign";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Testimonials from "./components/Testimonials";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import AIAssistant from "./components/AIAssistant";

export default function App() {
  const [currentSection, setCurrentSection] = useState("home");
  const [isLightTheme, setIsLightTheme] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Intro splash loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Theme Sync on start
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setIsLightTheme(true);
      document.documentElement.classList.add("light");
    } else {
      setIsLightTheme(false);
      document.documentElement.classList.remove("light");
    }
  }, []);

  const handleToggleTheme = () => {
    const nextTheme = !isLightTheme;
    setIsLightTheme(nextTheme);
    if (nextTheme) {
      localStorage.setItem("theme", "light");
      document.documentElement.classList.add("light");
    } else {
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.remove("light");
    }
  };

  // Scroll Trackers
  useEffect(() => {
    const handleScroll = () => {
      // 1. Scroll Progress indicator
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      // 2. Scroll to top button visibility
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer for Active section highlight
  useEffect(() => {
    const sections = ["home", "about", "experience", "services", "projects", "skills", "certifications", "blog", "contact"];
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -60% 0px", // triggers when center passes active viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setCurrentSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigateSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isLightTheme ? "bg-white text-gray-900" : "bg-[#0b0b0f] text-white"
    }`}>
      
      {/* Intro Loader Animation */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#0b0b0f] text-white"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary p-[1px] flex items-center justify-center shadow-2xl">
                <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-[#0b0b0f]">
                  <Cpu className="h-8 w-8 text-accent animate-pulse" />
                </div>
              </div>
              <div>
                <h1 className="font-display text-lg font-bold tracking-widest uppercase">RAJNEESH JANGRA</h1>
                <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">AI & Full-Stack Operations Engine</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Scroll progress bar */}
          <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-white/5">
            <div
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-75"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Core Sticky Navbar */}
          <Navbar
            currentSection={currentSection}
            isLightTheme={isLightTheme}
            onToggleTheme={handleToggleTheme}
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenAI={() => setIsAIOpen(true)}
          />

          {/* Sections coordinates */}
          <Hero isLightTheme={isLightTheme} onOpenAI={() => setIsAIOpen(true)} />
          
          <About isLightTheme={isLightTheme} />
          
          <Experience isLightTheme={isLightTheme} />
          
          <Services isLightTheme={isLightTheme} />
          
          <Projects isLightTheme={isLightTheme} />
          
          <GraphicDesign isLightTheme={isLightTheme} />
          
          <Skills isLightTheme={isLightTheme} />
          
          <Certifications isLightTheme={isLightTheme} />
          
          <Testimonials isLightTheme={isLightTheme} />
          
          <Blog isLightTheme={isLightTheme} />
          
          <Contact isLightTheme={isLightTheme} />
          
          {/* Main Branded Footer */}
          <Footer isLightTheme={isLightTheme} />

          {/* AI Floating Button (bottom left or right) */}
          <div className="fixed bottom-6 right-6 z-30 flex flex-col gap-3">
            {/* Scroll Top Button */}
            <AnimatePresence>
              {showScrollTop && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className={`rounded-full p-3 transition-all hover:scale-[1.05] cursor-pointer shadow-lg ${
                    isLightTheme
                      ? "bg-white border border-black/10 text-gray-800 shadow-black/5"
                      : "bg-[#16161d] border border-white/10 text-white shadow-black/40"
                  }`}
                  title="Scroll to Top"
                >
                  <ArrowUp className="h-4.5 w-4.5" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Float AI Button */}
            <button
              onClick={() => setIsAIOpen(true)}
              className="rounded-full bg-gradient-to-tr from-primary to-secondary p-4 text-white shadow-lg hover:shadow-primary/30 transition-transform hover:scale-[1.05] cursor-pointer"
              title="Talk to My AI Assistant"
            >
              <Brain className="h-5 w-5 text-accent animate-pulse" />
            </button>
          </div>

          {/* Keyboard Triggered Command Center Palette */}
          <CommandPalette
            isOpen={isCommandPaletteOpen}
            onClose={() => setIsCommandPaletteOpen(false)}
            onNavigate={handleNavigateSection}
            onToggleTheme={handleToggleTheme}
            onOpenAI={() => setIsAIOpen(true)}
          />

          {/* AI Virtual Agent Slide out Drawer */}
          <AIAssistant
            isOpen={isAIOpen}
            onClose={() => setIsAIOpen(false)}
            isLightTheme={isLightTheme}
          />
        </>
      )}
    </div>
  );
}
