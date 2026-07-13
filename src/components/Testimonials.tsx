import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight, User } from "lucide-react";
import { testimonials } from "../data/portfolioData";

interface TestimonialsProps {
  isLightTheme: boolean;
}

export default function Testimonials({ isLightTheme }: TestimonialsProps) {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className={`py-24 relative overflow-hidden ${
        isLightTheme ? "bg-white text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      {/* Background glowing rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
            Client & Peer Endorsements
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Industry Recommendations
          </h2>
        </div>

        {/* Carousel slide box */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className={`p-8 sm:p-12 rounded-2xl border relative flex flex-col justify-between ${
                isLightTheme
                  ? "bg-gray-50 border-black/5 shadow-md"
                  : "bg-[#16161d]/50 border-white/5 shadow-xl shadow-black/20"
              }`}
            >
              {/* Quote marks */}
              <Quote className="absolute top-8 left-8 h-10 w-10 text-primary/10" />

              <div className="space-y-6 relative z-10">
                <p className={`text-sm sm:text-base leading-relaxed italic ${
                  isLightTheme ? "text-gray-700" : "text-gray-300"
                }`}>
                  "{current.content}"
                </p>

                {/* Author profile */}
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover border border-primary/20"
                  />
                  <div>
                    <h4 className="font-display text-sm font-bold">{current.name}</h4>
                    <span className="text-[11px] text-gray-500 font-mono block">
                      {current.role} — <span className="text-primary font-bold">{current.company}</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Handles */}
          <div className="flex items-center justify-end gap-2 mt-6">
            <button
              onClick={handlePrev}
              className={`rounded-lg p-2.5 border transition-colors cursor-pointer ${
                isLightTheme
                  ? "bg-white hover:bg-gray-100 border-black/10 text-gray-700"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white"
              }`}
              title="Previous recommendation"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNext}
              className={`rounded-lg p-2.5 border transition-colors cursor-pointer ${
                isLightTheme
                  ? "bg-white hover:bg-gray-100 border-black/10 text-gray-700"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white"
              }`}
              title="Next recommendation"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-6 left-12 flex gap-1.5 pointer-events-none hidden sm:flex">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-primary" : "w-1.5 bg-gray-600"
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
