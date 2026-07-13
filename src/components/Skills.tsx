import { useState } from "react";
import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { skills, Skill } from "../data/portfolioData";

interface SkillsProps {
  isLightTheme: boolean;
}

export default function Skills({ isLightTheme }: SkillsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "AI", "Full Stack", "Cloud & Systems", "Design & Marketing", "Coordination & Business"];

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory = selectedCategory === "All" || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="skills"
      className={`py-24 relative ${
        isLightTheme ? "bg-white text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        
        {/* Section Heading & Utilities */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
              Expertise & Stack
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Technical Stack & Management
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
              Hand-coded frameworks, deployment engines, administrative billing trackers, and creative tools vetted across 7 years of active delivery.
            </p>
          </div>

          {/* Interactive Live Search */}
          <div className="relative w-full max-w-xs">
            <Icons.Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search e.g. React, Docker, SLA..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full rounded-xl pl-10 pr-4 py-2.5 text-xs outline-none transition-colors border ${
                isLightTheme
                  ? "bg-gray-50 border-black/10 text-gray-800 focus:border-primary focus:bg-white"
                  : "bg-white/5 border-white/10 text-white focus:border-primary focus:bg-[#16161d]"
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <Icons.X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap gap-1.5 mb-10 pb-2 border-b border-white/5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
              }}
              className={`text-[10px] sm:text-xs font-semibold px-4 py-2 rounded-full border transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary border-primary text-white"
                  : isLightTheme
                    ? "bg-gray-100 text-gray-600 border-black/5 hover:bg-gray-200"
                    : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Bars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {filteredSkills.length === 0 ? (
            <div className="md:col-span-2 text-center py-12 text-sm text-gray-500 font-mono">
              No matching skills found. Try typing another search query.
            </div>
          ) : (
            filteredSkills.map((skill, index) => {
              // Lookup matching icon dynamically
              const IconComponent = (Icons as any)[skill.iconName] || Icons.Cpu;
              
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
                  className="space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        <IconComponent className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs sm:text-sm font-semibold">{skill.name}</span>
                    </div>
                    <span className="text-xs font-mono text-gray-400 font-bold">{skill.level}%</span>
                  </div>

                  {/* Skill Progress Bar */}
                  <div className={`h-2 w-full rounded-full overflow-hidden ${
                    isLightTheme ? "bg-gray-100" : "bg-white/5"
                  }`}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full group-hover:animate-pulse"
                    />
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
}
