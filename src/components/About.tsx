import { motion } from "motion/react";
import { BrainCircuit, Compass, Award, ShieldCheck, Cpu } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

interface AboutProps {
  isLightTheme: boolean;
}

export default function About({ isLightTheme }: AboutProps) {
  const iconMap: Record<string, any> = {
    "Architectural Honesty": Cpu,
    "Strategic Synergy": BrainCircuit,
    "Sartorial Quality": Award,
    "Continuous Evolution": ShieldCheck,
  };

  return (
    <section
      id="about"
      className={`py-24 relative overflow-hidden ${
        isLightTheme ? "bg-gray-50/50 text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold uppercase tracking-wider text-primary font-mono"
          >
            About Me
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Bridging Business Strategy <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              With Advanced Engineering
            </span>
          </motion.h2>
        </div>

        {/* Story and Bento Blocks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Detailed Story (Left Column) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold">The Journey of a Multi-Disciplinary Leader</h3>
            
            {personalInfo.aboutStory.split("\n\n").map((para, i) => (
              <p
                key={i}
                className={`text-sm sm:text-base leading-relaxed ${
                  isLightTheme ? "text-gray-600" : "text-gray-400"
                }`}
              >
                {para}
              </p>
            ))}

            {/* Quick Location Badge */}
            <div className="pt-4 flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Operating Out Of: {personalInfo.location}
              </span>
            </div>
          </motion.div>

          {/* Mission & Vision Bento Cards (Right Column) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`p-6 rounded-2xl border ${
                isLightTheme
                  ? "bg-white border-black/5 shadow-md shadow-black/5"
                  : "bg-[#16161d]/60 border-white/5 shadow-xl shadow-black/20"
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                <Compass className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold mb-2">Our Core Mission</h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>
                {personalInfo.mission}
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`p-6 rounded-2xl border ${
                isLightTheme
                  ? "bg-white border-black/5 shadow-md shadow-black/5"
                  : "bg-[#16161d]/60 border-white/5 shadow-xl shadow-black/20"
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary mb-4">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <h4 className="font-display text-base font-bold mb-2">Our Operating Vision</h4>
              <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>
                {personalInfo.vision}
              </p>
            </motion.div>

          </div>
        </div>

        {/* Core Values Sub-grid */}
        <div>
          <div className="border-t border-white/5 pt-12 mb-8">
            <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight">Guiding Core Principles</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {personalInfo.coreValues.map((val, idx) => {
              const Icon = iconMap[val.title] || Cpu;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`p-6 rounded-xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                    isLightTheme
                      ? "bg-white border-black/5 shadow-sm hover:shadow-md"
                      : "bg-[#16161d]/40 border-white/5 hover:border-primary/20 hover:bg-[#16161d]/60"
                  }`}
                >
                  <div>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h4 className="font-display text-sm font-semibold mb-2">{val.title}</h4>
                    <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
                      {val.description}
                    </p>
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
