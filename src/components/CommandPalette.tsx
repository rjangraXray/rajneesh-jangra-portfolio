import { useEffect, useState, useRef } from "react";
import { Search, Terminal, ArrowRight, X, Cpu, Briefcase, Phone, FileText, Brain } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onToggleTheme: () => void;
  onOpenAI: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onToggleTheme,
  onOpenAI,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggle
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const commands = [
    { id: "home", title: "Go to Home Section", category: "Navigation", icon: Terminal, action: () => onNavigate("home") },
    { id: "about", title: "Read Professional Story", category: "Navigation", icon: FileText, action: () => onNavigate("about") },
    { id: "experience", title: "View Career Experience", category: "Navigation", icon: Briefcase, action: () => onNavigate("experience") },
    { id: "projects", title: "Explore Case Studies", category: "Navigation", icon: Cpu, action: () => onNavigate("projects") },
    { id: "services", title: "See Service Offerings", category: "Navigation", icon: Briefcase, action: () => onNavigate("services") },
    { id: "skills", title: "Search Core Technical Skills", category: "Navigation", icon: Terminal, action: () => onNavigate("skills") },
    { id: "contact", title: "Contact Rajneesh Jangra", category: "Navigation", icon: Phone, action: () => onNavigate("contact") },
    { id: "theme", title: "Toggle Dark / Light Mode", category: "Preferences", icon: Search, action: () => { onToggleTheme(); onClose(); } },
    { id: "ai", title: "Launch Virtual AI Agent Chat", category: "AI Assistant", icon: Brain, action: () => { onOpenAI(); onClose(); } },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Palette Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -8 }}
          transition={{ duration: 0.15 }}
          className="relative w-full max-w-xl overflow-hidden rounded-xl border border-white/10 bg-[#12121a]/95 shadow-2xl backdrop-blur-md"
        >
          {/* Header */}
          <div className="flex items-center border-b border-white/5 px-4 py-3">
            <Search className="h-5 w-5 text-gray-400 mr-3" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search sections, preferences, or technical services..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-white placeholder-gray-500 outline-none"
            />
            <button
              onClick={onClose}
              className="rounded-md p-1 text-gray-400 hover:bg-white/5 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* List */}
          <div className="max-h-72 overflow-y-auto p-2">
            {filteredCommands.length === 0 ? (
              <div className="py-6 text-center text-xs text-gray-500">
                No commands matching your search queries.
              </div>
            ) : (
              Object.entries(
                filteredCommands.reduce((acc, cmd) => {
                  acc[cmd.category] = acc[cmd.category] || [];
                  acc[cmd.category].push(cmd);
                  return acc;
                }, {} as Record<string, typeof commands>)
              ).map(([category, items]) => (
                <div key={category} className="mb-2 last:mb-0">
                  <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                    {category}
                  </div>
                  {items.map((cmd) => {
                    const Icon = cmd.icon;
                    return (
                      <button
                        key={cmd.id}
                        onClick={() => {
                          cmd.action();
                          if (cmd.id !== "theme" && cmd.id !== "ai") {
                            onClose();
                          }
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-gray-400" />
                          <span>{cmd.title}</span>
                        </div>
                        <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 text-primary" />
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-white/5 bg-black/20 px-4 py-2 text-[10px] text-gray-500">
            <div>
              Press <kbd className="rounded bg-white/10 px-1 py-0.5 text-gray-300">esc</kbd> to close
            </div>
            <div className="flex gap-2">
              <span>↑↓ to navigate</span>
              <span>↵ to select</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
