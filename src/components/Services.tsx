import { motion } from "motion/react";
import * as Icons from "lucide-react";
import { services } from "../data/portfolioData";

interface ServicesProps {
  isLightTheme: boolean;
}

export default function Services({ isLightTheme }: ServicesProps) {
  return (
    <section
      id="services"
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
            Capabilities & Offerings
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Premium Solutions & Specialized Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className={`text-xs sm:text-sm max-w-xl mx-auto leading-relaxed ${
              isLightTheme ? "text-gray-500" : "text-gray-400"
            }`}
          >
            Leveraging a multi-disciplinary approach to build and operate reliable enterprise software, brand identity packages, and automated operations.
          </motion.p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, idx) => {
            // Dynamically lookup icon from Lucide
            const IconComponent = (Icons as any)[srv.iconName] || Icons.Cpu;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative group p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  isLightTheme
                    ? "bg-white border-black/5 hover:border-black/10 hover:shadow-black/5"
                    : "bg-[#16161d]/50 border-white/5 hover:border-primary/20 hover:bg-[#16161d]/80 hover:shadow-black/40"
                }`}
              >
                {/* Glowing edge hover indicator */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl" />

                <div className="space-y-4">
                  {/* Icon Shield */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-105">
                    <IconComponent className="h-6 w-6 text-primary group-hover:text-accent transition-colors" />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-bold tracking-tight">{srv.title}</h3>
                    <p className={`text-xs leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
                      {srv.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="border-t border-white/5 pt-4">
                    <ul className="space-y-2">
                      {srv.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-[11px] text-gray-500">
                          <Icons.Check className="h-3 w-3 text-emerald-500 shrink-0" />
                          <span className={`font-medium ${isLightTheme ? "text-gray-600" : "text-gray-400"}`}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
