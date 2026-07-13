import { Cpu, Heart, MapPin, Mail, ArrowUp } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

interface FooterProps {
  isLightTheme: boolean;
}

export default function Footer({ isLightTheme }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      className={`border-t py-12 relative overflow-hidden ${
        isLightTheme ? "bg-white border-black/5 text-gray-900" : "bg-[#0b0b0f] border-white/5 text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Main Content Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
          
          {/* Logo & Bio */}
          <div className="md:col-span-5 space-y-4">
            <button 
              onClick={handleScrollToTop}
              className="flex items-center gap-2 group text-left cursor-pointer"
            >
              <div className="relative h-9 w-9 rounded-lg bg-gradient-to-tr from-primary to-secondary p-[1px]">
                <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#0b0b0f] text-white">
                  <span className="font-display text-sm font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">RJ</span>
                </div>
              </div>
              <div>
                <span className="block font-display text-xs font-bold tracking-widest uppercase">Rajneesh Jangra</span>
                <span className="block text-[9px] text-gray-500 font-mono tracking-tight">AI solutions & Operations</span>
              </div>
            </button>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
              Designing secure cognitive services, modular web interfaces, and high-fidelity automations that increase operational efficiency.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-mono text-gray-500">
              <MapPin className="h-3 w-3 text-red-500" /> Haryana, India
            </div>
          </div>

          {/* Sitemap Navigation */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-primary font-mono">Sitemap</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button onClick={() => handleScrollToSection("home")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">Home</button>
              <button onClick={() => handleScrollToSection("about")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">About</button>
              <button onClick={() => handleScrollToSection("experience")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">Experience</button>
              <button onClick={() => handleScrollToSection("services")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">Services</button>
              <button onClick={() => handleScrollToSection("projects")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">Projects</button>
              <button onClick={() => handleScrollToSection("skills")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">Skills</button>
              <button onClick={() => handleScrollToSection("certifications")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">Certifications</button>
              <button onClick={() => handleScrollToSection("contact")} className="text-left text-gray-500 hover:text-primary transition-colors cursor-pointer">Contact</button>
            </div>
          </div>

          {/* Quick Contact action */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-primary font-mono">Operations Status</h4>
            <div className="space-y-1">
              <span className="block text-xs font-semibold text-white">Accepting Consulting Projects</span>
              <span className="block text-[10px] text-gray-500 leading-normal">
                Interested in custom pipelines? Send an outline to <span className="text-primary font-bold">{personalInfo.contact.email}</span>.
              </span>
            </div>
            {/* Scroll to Top Trigger */}
            <button
              onClick={handleScrollToTop}
              className="mt-4 flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/5 px-3 py-1.5 text-xs text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Back to Top
            </button>
          </div>

        </div>

        {/* Bottom Credits / SEO Schema elements */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-500 font-mono">
          <p>© {new Date().getFullYear()} Rajneesh Jangra. All operational rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered with <Heart className="h-3 w-3 text-red-500" /> & <Cpu className="h-3 w-3 text-primary" /> in Haryana, India
          </p>
        </div>

      </div>
    </footer>
  );
}
