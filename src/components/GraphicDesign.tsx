import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Palette, Layers, ZoomIn, X, ImageIcon } from "lucide-react";
import { graphicDesignGallery } from "../data/portfolioData";

interface GraphicDesignProps {
  isLightTheme: boolean;
}

export default function GraphicDesign({ isLightTheme }: GraphicDesignProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const categories = ["All", "Brand Identity", "LinkedIn Creatives", "Presentations", "Instagram Posts", "Logo Designs", "Banner Designs"];

  const filteredDesigns = selectedCategory === "All"
    ? graphicDesignGallery
    : graphicDesignGallery.filter(item => item.category === selectedCategory);

  return (
    <section
      id="graphic-design"
      className={`py-24 relative overflow-hidden ${
        isLightTheme ? "bg-gray-50/50 text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
              Creative Assets & Branding
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight flex items-center gap-2">
              <Palette className="h-6 w-6 text-primary" /> Graphic Design Portfolio
            </h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
              SaaS templates, business slides, logo vector designs, and social media media creatives handcrafted to establish corporate trust and premium styling.
            </p>
          </div>

          {/* Filtering Category Tabs */}
          <div className="flex flex-wrap gap-1 bg-[#12121c]/40 rounded-xl p-1 border border-white/5 backdrop-blur-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[10px] sm:text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary text-white"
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDesigns.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`group rounded-2xl overflow-hidden border flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                isLightTheme
                  ? "bg-white border-black/5"
                  : "bg-[#16161d]/50 border-white/5"
              }`}
            >
              {/* Media Card */}
              <div className="relative aspect-video overflow-hidden bg-black cursor-pointer" onClick={() => setActiveImage(item.image)}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
                
                {/* Overlay Hover details */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="flex items-center gap-1 bg-white/10 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/20">
                    <ZoomIn className="h-3.5 w-3.5" /> Preview Asset
                  </span>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="h-3.5 w-3.5 text-primary" />
                  <span className="text-[9px] font-mono font-bold text-primary uppercase tracking-widest">{item.category}</span>
                </div>
                <h3 className="font-display text-sm font-bold">{item.title}</h3>
                <p className={`text-[11px] sm:text-xs leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
                  {item.description}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Dynamic Lightbox Modal */}
        <AnimatePresence>
          {activeImage && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveImage(null)}
                className="fixed inset-0 bg-black/90 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", damping: 30 }}
                className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl border border-white/10 shadow-2xl"
              >
                <button
                  onClick={() => setActiveImage(null)}
                  className="absolute top-4 right-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <img
                  src={activeImage}
                  alt="High Resolution Preview"
                  className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
