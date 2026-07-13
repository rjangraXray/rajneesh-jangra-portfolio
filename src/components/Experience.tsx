import { useState } from "react";
import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin, ChevronRight, CheckCircle } from "lucide-react";
import { experiences } from "../data/portfolioData";

interface ExperienceProps {
  isLightTheme: boolean;
}

export default function Experience({ isLightTheme }: ExperienceProps) {
  const [activeTab, setActiveTab] = useState(experiences[0].id);

  return (
    <section
      id="experience"
      className={`py-24 relative ${
        isLightTheme ? "bg-white text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-primary font-mono"
          >
            History & Track Record
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Professional Experience Timeline
          </motion.h2>
        </div>

        {/* Layout: Sidebar and Content Tab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tab Selection Sidebar (Left Column) */}
          <div className="lg:col-span-4 space-y-3">
            {experiences.map((exp, idx) => (
              <button
                key={exp.id}
                onClick={() => setActiveTab(exp.id)}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                  activeTab === exp.id
                    ? isLightTheme
                      ? "bg-black text-white border-black"
                      : "bg-[#16161d] border-primary text-white shadow-lg shadow-primary/5"
                    : isLightTheme
                      ? "bg-gray-50 border-black/5 text-gray-600 hover:bg-gray-100"
                      : "bg-white/5 border-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                <div className="space-y-1">
                  <span className="block font-display text-xs font-bold uppercase tracking-widest text-primary font-mono">
                    {exp.company}
                  </span>
                  <h4 className="font-display text-sm font-semibold tracking-tight">{exp.role}</h4>
                  <span className="block text-[10px] text-gray-500 font-mono">{exp.period}</span>
                </div>
                <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${
                  activeTab === exp.id ? "translate-x-1 text-accent" : "text-gray-500"
                }`} />
              </button>
            ))}
          </div>

          {/* Active Job Details Panel (Right Column) */}
          <div className="lg:col-span-8">
            {experiences.map((exp) => {
              if (exp.id !== activeTab) return null;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`p-6 sm:p-8 rounded-2xl border ${
                    isLightTheme
                      ? "bg-white border-black/5 shadow-md"
                      : "bg-[#16161d]/50 border-white/5 shadow-xl shadow-black/20"
                  }`}
                >
                  {/* Job Metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-6 mb-6">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold">{exp.role}</h3>
                      <span className="text-sm font-semibold text-primary block mt-1">{exp.company}</span>
                    </div>
                    <div className="space-y-1.5 text-right sm:text-right">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                        <Calendar className="h-3.5 w-3.5 text-secondary" /> {exp.period}
                      </span>
                      <span className="block text-[11px] text-gray-500 font-mono flex items-center gap-1 justify-end">
                        <MapPin className="h-3 w-3 text-red-500" /> {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${
                    isLightTheme ? "text-gray-600" : "text-gray-300"
                  }`}>
                    {exp.description}
                  </p>

                  {/* Accomplishments Bullets */}
                  <div className="space-y-4 mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary font-mono">Core Achievements</h4>
                    <ul className="space-y-3">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle className="h-4.5 w-4.5 text-accent shrink-0 mt-0.5" />
                          <span className={`text-xs sm:text-sm leading-relaxed ${
                            isLightTheme ? "text-gray-600" : "text-gray-400"
                          }`}>
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills/Tools list */}
                  <div className="border-t border-white/5 pt-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-primary font-mono mb-3">Associated Technologies & Methods</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-full border ${
                            isLightTheme
                              ? "bg-gray-100 text-gray-700 border-black/5"
                              : "bg-white/5 text-gray-300 border-white/5"
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
