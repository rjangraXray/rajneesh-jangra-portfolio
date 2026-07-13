import { motion } from "motion/react";
import { Award, ShieldCheck, ExternalLink, ShieldAlert } from "lucide-react";
import { certifications } from "../data/portfolioData";

interface CertificationsProps {
  isLightTheme: boolean;
}

export default function Certifications({ isLightTheme }: CertificationsProps) {
  return (
    <section
      id="certifications"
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
            Verified Credentials
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight"
          >
            Professional Certifications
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
            Vetted technical and operational credentials, establishing verified capability in solutions architecture, enterprise networks, and project execution.
          </motion.p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`group relative p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                isLightTheme
                  ? "bg-white border-black/5 hover:border-black/10 shadow-sm"
                  : "bg-[#16161d]/40 border-white/5 hover:border-primary/20 hover:bg-[#16161d]/60"
              }`}
            >
              {/* Shield Design */}
              <div className="space-y-4">
                <div className={`h-11 w-11 rounded-xl bg-gradient-to-tr ${cert.badgeColor} p-[1px]`}>
                  <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#0b0b0f] text-white">
                    <Award className="h-5 w-5 text-accent" />
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 font-mono block font-semibold">{cert.issuer}</span>
                  <h3 className="font-display text-xs sm:text-sm font-bold leading-snug group-hover:text-primary transition-colors">
                    {cert.title}
                  </h3>
                </div>
              </div>

              {/* ID Metadata */}
              <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between text-[10px] font-mono text-gray-500">
                <span>ID: {cert.credentialId || "N/A"}</span>
                <span className="font-semibold text-primary">{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
