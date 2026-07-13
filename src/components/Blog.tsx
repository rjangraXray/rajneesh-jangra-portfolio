import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Calendar, Clock, X, ArrowUpRight, HelpCircle } from "lucide-react";
import { blogPosts, BlogPost } from "../data/portfolioData";

interface BlogProps {
  isLightTheme: boolean;
}

export default function Blog({ isLightTheme }: BlogProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section
      id="blog"
      className={`py-24 relative overflow-hidden ${
        isLightTheme ? "bg-gray-50/50 text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
            Insights & Ideas
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Technical Log & Publications
          </h2>
          <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
            Written insights covering Generative AI integration, system orchestration, billing precision, and lightweight container virtualization.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group rounded-2xl overflow-hidden border flex flex-col justify-between cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                isLightTheme
                  ? "bg-white border-black/5 hover:border-black/10"
                  : "bg-[#16161d]/40 border-white/5 hover:border-primary/20 hover:bg-[#16161d]/60"
              }`}
              onClick={() => setSelectedPost(post)}
            >
              {/* Cover Image */}
              <div className="relative aspect-video overflow-hidden bg-black/40 border-b border-white/5">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                />
                <span className="absolute bottom-3 left-3 text-[9px] font-mono font-bold bg-primary px-2.5 py-0.5 rounded text-white shadow">
                  {post.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  {/* Meta */}
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 font-mono">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                  </div>

                  <h3 className="font-display text-sm sm:text-base font-bold group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className={`text-[11px] sm:text-xs leading-relaxed line-clamp-3 ${
                    isLightTheme ? "text-gray-600" : "text-gray-400"
                  }`}>
                    {post.summary}
                  </p>
                </div>

                {/* Read click */}
                <div className="border-t border-white/5 pt-3 flex items-center justify-between text-xs font-semibold text-primary group-hover:text-accent">
                  <span>Read Publication</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Detailed BlogPost Modal View (AnimatePresence) */}
        <AnimatePresence>
          {selectedPost && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPost(null)}
                className="fixed inset-0 bg-black/85 backdrop-blur-xs"
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: "spring", damping: 25 }}
                className={`relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border p-6 sm:p-8 shadow-2xl ${
                  isLightTheme 
                    ? "bg-white border-black/10 text-gray-900" 
                    : "bg-[#0e0e15] border-white/10 text-white"
                }`}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedPost(null)}
                  className={`absolute top-4 right-4 rounded-lg p-1.5 transition-colors ${
                    isLightTheme ? "hover:bg-black/5 text-gray-500" : "hover:bg-white/5 text-gray-400"
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Header Information */}
                <div className="space-y-4 mb-6">
                  <span className="text-[10px] font-mono tracking-widest uppercase bg-primary px-3 py-1 rounded text-white font-bold">{selectedPost.category}</span>
                  <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-snug">{selectedPost.title}</h1>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-500 font-mono border-y border-white/5 py-2.5">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {selectedPost.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {selectedPost.readTime}</span>
                  </div>
                </div>

                {/* Body Content with nice Markdown styling support */}
                <div className={`text-xs sm:text-sm leading-relaxed space-y-4 mb-8 ${
                  isLightTheme ? "text-gray-700" : "text-gray-300"
                }`}>
                  {selectedPost.content.split("\n\n").map((chunk, ci) => {
                    if (chunk.startsWith("###")) {
                      return <h3 key={ci} className="font-display text-sm sm:text-base font-bold text-white pt-2">{chunk.replace("###", "").trim()}</h3>;
                    }
                    if (chunk.startsWith("-")) {
                      return (
                        <ul key={ci} className="list-disc pl-5 space-y-1">
                          {chunk.split("\n").map((li, lidx) => (
                            <li key={lidx}>{li.replace("-", "").trim()}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={ci}>{chunk}</p>;
                  })}
                </div>

                {/* Footer close trigger */}
                <div className="border-t border-white/5 pt-4 flex justify-end">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="rounded-xl bg-primary px-5 py-2 text-xs font-semibold text-white shadow hover:opacity-90 cursor-pointer"
                  >
                    Close Article
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
