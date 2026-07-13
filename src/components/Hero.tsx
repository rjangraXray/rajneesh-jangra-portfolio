import { useEffect, useState } from "react";
import { Brain, ArrowDown, FileDown, Cpu, Shield, Globe, Terminal } from "lucide-react";
import { motion } from "motion/react";
import { personalInfo } from "../data/portfolioData";

interface HeroProps {
  isLightTheme: boolean;
  onOpenAI: () => void;
}

export default function Hero({ isLightTheme, onOpenAI }: HeroProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Stats Counters state
  const [exp, setExp] = useState(0);
  const [projs, setProjs] = useState(0);
  const [clients, setClients] = useState(0);
  const [tech, setTech] = useState(0);

  useEffect(() => {
    // Elegant Count Up animation
    const expTimer = setInterval(() => setExp((v) => (v < 7 ? v + 1 : 7)), 120);
    const projTimer = setInterval(() => setProjs((v) => (v < 50 ? v + 2 : 50)), 25);
    const clientTimer = setInterval(() => setClients((v) => (v < 20 ? v + 1 : 20)), 50);
    const techTimer = setInterval(() => setTech((v) => (v < 10 ? v + 1 : 10)), 100);

    return () => {
      clearInterval(expTimer);
      clearInterval(projTimer);
      clearInterval(clientTimer);
      clearInterval(techTimer);
    };
  }, []);

  const fullTitles = personalInfo.titles;

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = fullTitles[titleIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, 100);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % fullTitles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, fullTitles]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden ${
        isLightTheme ? "radial-grid-light text-gray-900" : "radial-grid text-white"
      }`}
    >
      {/* Dynamic Background glowing nodes from Sleek Theme */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#6C63FF]/20 rounded-full blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#00D4FF]/10 rounded-full blur-[100px] pointer-events-none animate-pulse duration-[10000ms]" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex px-3 py-1 bg-[#6C63FF]/10 border border-[#6C63FF]/20 rounded-lg text-[#6C63FF] text-xs font-bold uppercase tracking-widest font-mono"
            >
              Multi-Disciplinary Professional
            </motion.div>

            <div className="space-y-4">
              <motion.h3
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-sm font-semibold uppercase tracking-wider font-mono text-gray-400"
              >
                Hi, I'm Rajneesh Jangra
              </motion.h3>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display text-5xl sm:text-7xl font-extrabold tracking-tight leading-[1.1]"
              >
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]">Rajneesh Jangra</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-lg sm:text-xl font-medium leading-relaxed text-gray-300 max-w-xl"
              >
                Building AI-Powered Business Solutions that Scale.
              </motion.p>

              {/* Typing Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="h-10 flex items-center"
              >
                <p className="text-base sm:text-lg font-semibold text-gray-400 font-display">
                  Specializing in <span className="text-white cursor-blink font-bold border-b border-accent pb-0.5">{currentText}</span>
                </p>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xs sm:text-sm leading-relaxed text-gray-400 max-w-xl"
            >
              Over 7 years of deep full-stack experience bridging the gap between high-performance systems deployment, autonomous workflow pipelines, client SLA coordination, and premium digital operations.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <button
                onClick={() => handleScrollTo("contact")}
                className="px-6 py-3 bg-gradient-to-r from-[#6C63FF] to-[#7F5AF0] rounded-xl font-bold text-xs text-white shadow-lg shadow-[#6C63FF]/20 hover:shadow-xl hover:shadow-[#6C63FF]/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                Hire Me Now
              </button>
              
              <button
                onClick={() => handleScrollTo("projects")}
                className="px-6 py-3 bg-[#16161D] border border-white/10 text-xs font-bold text-white rounded-xl hover:bg-white/5 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                View Projects
              </button>

              <button
                onClick={onOpenAI}
                className="px-6 py-3 rounded-xl border border-[#00D4FF]/20 bg-[#00D4FF]/5 text-xs font-bold text-[#00D4FF] flex items-center gap-2 hover:bg-[#00D4FF]/10 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <Brain className="h-4 w-4 text-accent animate-pulse" /> Talk to My AI Agent
              </button>
            </motion.div>
          </div>

          {/* Bento-styled 4-Quadrant Dashboard Preview Card Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-full py-4 relative z-10 w-full">
            
            {/* Quadrant 1 (AI Solutions) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-[#16161D]/60 backdrop-blur-xl border border-white/5 rounded-3xl p-5 flex flex-col justify-between h-48 group shadow-xl hover:shadow-[#6C63FF]/5 hover:border-[#6C63FF]/20 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF]/40 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-accent animate-pulse" />
                </div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">01 // AI</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-accent transition-colors">AI Solutions</h3>
                <p className="text-[10px] text-gray-400 mt-1 leading-snug">Gemini, Claude & custom LLM systems development.</p>
              </div>
            </motion.div>

            {/* Quadrant 2 (Development) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-[#16161D]/60 backdrop-blur-xl border border-white/5 rounded-3xl p-5 flex flex-col justify-between h-48 group shadow-xl hover:shadow-[#7F5AF0]/5 hover:border-[#7F5AF0]/20 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7F5AF0] to-[#6C63FF]/40 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-primary" />
                </div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">02 // DEV</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors">Full Stack</h3>
                <p className="text-[10px] text-gray-400 mt-1 leading-snug">TypeScript, React, Node.js & cloud infrastructure.</p>
              </div>
            </motion.div>

            {/* Quadrant 3 (Digital Ops) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-[#16161D]/60 backdrop-blur-xl border border-white/5 rounded-3xl p-5 flex flex-col justify-between h-48 group shadow-xl hover:shadow-[#00D4FF]/5 hover:border-[#00D4FF]/20 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D4FF]/40 to-[#7F5AF0]/40 flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-accent" />
                </div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">03 // OPS</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-accent transition-colors">Digital Ops</h3>
                <p className="text-[10px] text-gray-400 mt-1 leading-snug">Automations, n8n, SEO, and graphic workflows.</p>
              </div>
            </motion.div>

            {/* Quadrant 4 (Project Mgmt) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-[#16161D]/60 backdrop-blur-xl border border-white/5 rounded-3xl p-5 flex flex-col justify-between h-48 group shadow-xl hover:shadow-white/5 hover:border-white/10 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-gray-300" />
                </div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">04 // PM</span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-gray-300 transition-colors">Management</h3>
                <p className="text-[10px] text-gray-400 mt-1 leading-snug">SLA reporting, corporate billing, & AMC planning.</p>
              </div>
            </motion.div>

          </div>

        </div>

        {/* Stats Blocks */}
        <div className="mt-20 border-t border-white/5 pt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-1"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary font-mono">{exp}+</h2>
              <p className="text-xs font-semibold tracking-wider uppercase text-gray-400">Years Experience</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="space-y-1"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-secondary font-mono">{projs}+</h2>
              <p className="text-xs font-semibold tracking-wider uppercase text-gray-400">Completed Projects</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="space-y-1"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-accent font-mono">{clients}+</h2>
              <p className="text-xs font-semibold tracking-wider uppercase text-gray-400">Satisfied Clients</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
              className="space-y-1"
            >
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white font-mono">{tech}+</h2>
              <p className="text-xs font-semibold tracking-wider uppercase text-gray-400">Core Technologies</p>
            </motion.div>
          </div>
        </div>

        {/* Floating anchor scroll down */}
        <div className="hidden md:flex justify-center mt-12 animate-bounce">
          <button
            onClick={() => handleScrollTo("about")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/5 bg-white/5 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
