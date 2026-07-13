import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Github, Layers, ArrowRight, X, HelpCircle, Search, ClipboardList, Settings, ShieldCheck, TrendingUp } from "lucide-react";
import { projects, Project } from "../data/portfolioData";

interface ProjectsProps {
  isLightTheme: boolean;
}

export default function Projects({ isLightTheme }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "AI & Automation", "Full Stack Systems", "Cloud & Business Intelligence"];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory || (selectedCategory === "AI & Automation" && p.category.includes("AI")));

  return (
    <section
      id="projects"
      className={`py-24 relative ${
        isLightTheme ? "bg-white text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
              Product Case Studies
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Featured Engineering Projects
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
              Explore production-ready systems, corporate software modules, and automated architectures engineered for real business leverage.
            </p>
          </div>

          {/* Filtering Category Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-[#12121c]/40 rounded-xl p-1 border border-white/5 backdrop-blur-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : isLightTheme
                      ? "text-gray-600 hover:text-black hover:bg-black/5"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:shadow-2xl ${
                isLightTheme
                  ? "bg-gray-50 border-black/5 hover:border-black/10 hover:shadow-black/5"
                  : "bg-[#16161d]/40 border-white/5 hover:border-primary/20 hover:shadow-black/40"
              }`}
            >
              {/* Cover Image Placeholder with beautiful abstract styling overlay */}
              <div className="relative h-48 overflow-hidden bg-gradient-to-tr from-[#12121a] to-[#252538] border-b border-white/5">
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute top-4 left-4 text-[10px] font-mono tracking-wider font-bold bg-primary px-2.5 py-1 rounded-md text-white shadow-md">
                  {proj.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display text-base sm:text-lg font-bold group-hover:text-primary transition-colors">
                    {proj.title}
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    isLightTheme ? "text-gray-600" : "text-gray-400"
                  }`}>
                    {proj.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {proj.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono bg-white/5 px-2 py-0.5 rounded-md text-gray-400 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                  {proj.tags.length > 4 && (
                    <span className="text-[9px] font-mono bg-white/5 px-2 py-0.5 rounded-md text-primary font-semibold">
                      +{proj.tags.length - 4} more
                    </span>
                  )}
                </div>

                {/* Action footer */}
                <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(proj)}
                    className="text-xs font-semibold text-primary group-hover:text-accent flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    Read Case Study <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <div className="flex items-center gap-2">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-1.5 rounded-lg border transition-all ${
                          isLightTheme ? "hover:bg-black/5 border-black/10 text-gray-600" : "hover:bg-white/5 border-white/10 text-gray-400"
                        }`}
                        title="View GitHub Repository"
                      >
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.demoUrl && (
                      <a
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-1.5 rounded-lg border transition-all ${
                          isLightTheme ? "hover:bg-black/5 border-black/10 text-gray-600" : "hover:bg-white/5 border-white/10 text-gray-400"
                        }`}
                        title="Open Live Application"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed Case Study Overlay (AnimatePresence) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex justify-end">
              {/* Blur Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-black/75 backdrop-blur-xs"
              />

              {/* Case Study Slide-over body */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className={`relative flex h-full w-full max-w-2xl flex-col border-l shadow-2xl overflow-y-auto ${
                  isLightTheme 
                    ? "border-black/10 bg-white text-gray-900" 
                    : "border-white/10 bg-[#0e0e15] text-white"
                }`}
              >
                {/* Fixed Top Close Area */}
                <div className={`sticky top-0 z-15 flex items-center justify-between border-b px-6 py-4 backdrop-blur-md ${
                  isLightTheme ? "border-black/5 bg-white/90" : "border-white/5 bg-[#0e0e15]/90"
                }`}>
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-primary" />
                    <span className="text-[10px] font-mono font-bold uppercase text-gray-500 tracking-widest">Rajneesh Case Study</span>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className={`rounded-lg p-1.5 transition-colors ${
                      isLightTheme ? "hover:bg-black/5 text-gray-500" : "hover:bg-white/5 text-gray-400"
                    }`}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="px-6 py-8 space-y-8">
                  {/* Hero Cover */}
                  <div className="relative h-60 rounded-xl overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10 border border-white/5">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
                    <div className="absolute bottom-6 left-6 space-y-1">
                      <span className="text-[10px] font-mono tracking-widest uppercase bg-primary px-2.5 py-0.5 rounded text-white font-bold">{selectedProject.category}</span>
                      <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">{selectedProject.title}</h1>
                    </div>
                  </div>

                  {/* Summary Introduction */}
                  <div className="space-y-3">
                    <h3 className="font-display text-base font-bold">Executive Summary</h3>
                    <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Tech stack highlights */}
                  <div className="space-y-3 border-t border-white/5 pt-6">
                    <h4 className="text-xs font-mono font-bold uppercase text-primary tracking-wider">Technology Stack & Tools</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((t) => (
                        <span key={t} className={`text-xs font-mono font-semibold px-3 py-1 rounded-full ${
                          isLightTheme ? "bg-gray-100 text-gray-700" : "bg-white/5 text-gray-300 border border-white/5"
                        }`}>{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Complete Case Study Panels (Problem, Research, Solution, Implementation, Challenges, Outcome) */}
                  <div className="grid grid-cols-1 gap-6 border-t border-white/5 pt-6">
                    
                    {/* Problem */}
                    <div className={`p-5 rounded-xl border flex gap-4 ${
                      isLightTheme ? "bg-red-50/50 border-red-100" : "bg-red-500/5 border-red-500/10"
                    }`}>
                      <HelpCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="font-display text-sm font-bold text-red-500">The Problem & Friction</h4>
                        <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>{selectedProject.problem}</p>
                      </div>
                    </div>

                    {/* Research */}
                    <div className={`p-5 rounded-xl border flex gap-4 ${
                      isLightTheme ? "bg-blue-50/50 border-blue-100" : "bg-blue-500/5 border-blue-500/10"
                    }`}>
                      <Search className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="font-display text-sm font-bold text-blue-400">Analysis & Research Phase</h4>
                        <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>{selectedProject.research}</p>
                      </div>
                    </div>

                    {/* Solution */}
                    <div className={`p-5 rounded-xl border flex gap-4 ${
                      isLightTheme ? "bg-emerald-50/50 border-emerald-100" : "bg-emerald-500/5 border-emerald-500/10"
                    }`}>
                      <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="font-display text-sm font-bold text-emerald-500">The Engineered Solution</h4>
                        <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>{selectedProject.solution}</p>
                      </div>
                    </div>

                    {/* Implementation */}
                    <div className={`p-5 rounded-xl border flex gap-4 ${
                      isLightTheme ? "bg-[#12121c] border-black/5" : "bg-white/5 border-white/5"
                    }`}>
                      <ClipboardList className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="font-display text-sm font-bold text-primary">System Implementation</h4>
                        <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>{selectedProject.implementation}</p>
                      </div>
                    </div>

                    {/* Challenges */}
                    <div className={`p-5 rounded-xl border flex gap-4 ${
                      isLightTheme ? "bg-amber-50/50 border-amber-100" : "bg-amber-500/5 border-amber-500/10"
                    }`}>
                      <Settings className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h4 className="font-display text-sm font-bold text-amber-500">Technical Challenges & Overcoming Them</h4>
                        <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>{selectedProject.challenges}</p>
                      </div>
                    </div>

                    {/* Outcome & Results */}
                    <div className={`p-5 rounded-xl border flex gap-4 ${
                      isLightTheme ? "bg-indigo-50/50 border-indigo-100" : "bg-indigo-500/5 border-indigo-500/10"
                    }`}>
                      <TrendingUp className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div className="space-y-3 flex-1">
                        <div>
                          <h4 className="font-display text-sm font-bold text-indigo-400">Operating Outcomes</h4>
                          <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>{selectedProject.outcome}</p>
                        </div>
                        <div className="border-t border-white/5 pt-3 space-y-1.5">
                          <h5 className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-bold">Key Performance Results</h5>
                          <ul className="space-y-1.5">
                            {selectedProject.results.map((r, ri) => (
                              <li key={ri} className="flex items-center gap-2 text-xs font-semibold text-emerald-500">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Actions bar */}
                  <div className="flex gap-4 border-t border-white/5 pt-6 pb-4">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 rounded-xl bg-primary py-3 text-xs font-semibold text-white shadow-md text-center hover:opacity-90 transition-opacity"
                      >
                        Launch Live Demo
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 rounded-xl border py-3 text-xs font-semibold text-center hover:bg-white/5 transition-all flex items-center justify-center gap-1.5 ${
                          isLightTheme ? "border-black/10 text-gray-700" : "border-white/10 text-white"
                        }`}
                      >
                        <Github className="h-4 w-4" /> View Source Code
                      </a>
                    )}
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
