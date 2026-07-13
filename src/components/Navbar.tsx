import { useState, useEffect } from "react";
import { Menu, X, Search, Moon, Sun, Brain } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentSection: string;
  isLightTheme: boolean;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenAI: () => void;
}

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  currentSection,
  isLightTheme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenAI,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? isLightTheme
              ? "bg-white/80 shadow-md shadow-black/5 backdrop-blur-md py-3 border-b border-black/5"
              : "bg-[#0b0b0f]/80 shadow-md shadow-black/30 backdrop-blur-md py-3 border-b border-white/5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-12 flex items-center justify-between">
          {/* Logo Branding */}
          <button 
            onClick={() => handleLinkClick("home")}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] rounded-xl flex items-center justify-center font-bold text-lg text-white shadow-lg shadow-[#6C63FF]/20 transition-transform duration-300 group-hover:scale-105">
              R
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight block">
                Rajneesh<span className="text-[#6C63FF] font-black">.</span>
              </span>
              <span className="block text-[8px] text-gray-500 font-mono tracking-widest uppercase -mt-1">ENGINEER</span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/5 bg-[#12121c]/40 px-2.5 py-1.5 backdrop-blur-md">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-tight transition-all duration-300 cursor-pointer ${
                  currentSection === link.id
                    ? isLightTheme
                      ? "bg-[#6C63FF]/15 text-[#6C63FF] font-semibold"
                      : "bg-white/10 text-white font-semibold"
                    : isLightTheme
                      ? "text-gray-600 hover:text-black hover:bg-black/5"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Available status pill */}
          <div className="hidden xl:flex px-4 py-2 bg-white/5 border border-white/10 rounded-full items-center gap-2">
            <div className="w-2 h-2 bg-[#00C853] rounded-full animate-pulse" />
            <span className="text-xs text-white">Available for Projects</span>
          </div>

          {/* Actions & Utilities */}
          <div className="flex items-center gap-2">
            {/* Search Shortcut */}
            <button
              onClick={onOpenCommandPalette}
              className={`hidden md:flex items-center gap-2 rounded-lg border px-3 py-1.5 transition-all duration-200 text-left cursor-pointer hover:scale-[1.02] ${
                isLightTheme
                  ? "bg-gray-100 border-black/10 text-gray-500 hover:border-black/20"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20"
              }`}
              title="Search and Navigation (Cmd+K)"
            >
              <Search className="h-3.5 w-3.5 text-gray-500" />
              <span className="text-[10px] font-medium tracking-tight pr-4">Search portfolio...</span>
              <kbd className="hidden lg:inline-block rounded bg-white/10 px-1.5 py-0.5 text-[8px] font-mono border border-white/10 text-gray-400">⌘K</kbd>
            </button>

            {/* AI Assistant Button */}
            <button
              onClick={onOpenAI}
              className="flex h-9 items-center gap-1.5 rounded-lg bg-primary/10 border border-primary/20 px-3 py-1 text-primary text-xs font-semibold hover:bg-primary/20 transition-all duration-300"
              title="Ask Rajneesh's Virtual AI"
            >
              <Brain className="h-4 w-4 text-accent animate-pulse" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className={`rounded-lg p-2 transition-colors border ${
                isLightTheme
                  ? "bg-gray-50 hover:bg-gray-100 border-black/5 text-yellow-500"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-primary"
              }`}
              title={isLightTheme ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {isLightTheme ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Mobile Hamburger Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`rounded-lg p-2 lg:hidden transition-colors border ${
                isLightTheme
                  ? "bg-gray-50 hover:bg-gray-100 border-black/10 text-gray-800"
                  : "bg-white/5 hover:bg-white/10 border-white/10 text-white"
              }`}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-35 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className={`fixed top-0 left-0 right-0 border-b pt-24 pb-8 px-6 shadow-2xl ${
                isLightTheme ? "bg-white border-black/10 text-gray-900" : "bg-[#0b0b0f] border-white/10 text-white"
              }`}
            >
              <nav className="flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`text-left font-display text-lg font-semibold py-1 border-b transition-colors ${
                      currentSection === link.id
                        ? "text-primary border-primary"
                        : isLightTheme
                          ? "text-gray-600 hover:text-black border-transparent"
                          : "text-gray-400 hover:text-white border-transparent"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                {/* Search overlay button for mobile */}
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="flex items-center gap-3 font-display text-lg font-semibold py-2 text-gray-400 text-left border-b border-transparent"
                >
                  <Search className="h-5 w-5 text-primary" />
                  <span>Search Center</span>
                </button>
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
