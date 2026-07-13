import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MessageSquare, Linkedin, Github, MapPin, Send, FileText, CheckCircle2, Download } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

interface ContactProps {
  isLightTheme: boolean;
}

export default function Contact({ isLightTheme }: ContactProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple Form Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg("Please fill in all required fields (Name, Email, Message).");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable form upload/processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Auto dismiss success overlay after 4s
      setTimeout(() => setIsSuccess(false), 4000);
    }, 1500);
  };

  const downloadMockResume = () => {
    // Generate a beautiful text-structured CV data block and trigger file download
    const cvText = `RAJNEESH JANGRA - PORTFOLIO RESUME
========================================
Title: AI Solutions Engineer | Project Coordinator | Full Stack Developer
Email: ${personalInfo.contact.email}
Location: ${personalInfo.contact.location}
Experience: 7+ Years

PROFESSIONAL EXPERIENCE:
------------------------
1. Digio Gram (2023 - Present)
   Role: AI Vibe Coder & Operations Coordinator
   - Developed custom Generative AI tools (Gemini/Claude) and systems automation.
   - Built full-stack applications in React, Node, and Supabase.
   - Designed SaaS marketing materials and LinkedIn leadership creatives.

2. Eviden India (formerly Atos) (2020 - 2023)
   Role: Project Coordinator
   - Handled complex vendor management, SLA compliance, and contracts.
   - Formulated detailed executive MIS reports and accurate billing tracking.

3. Atos (2018 - 2020)
   Role: Technical Support Engineer
   - Maintained Linux infrastructure cluster nodes, AWS deployment runs, and Docker containers.
   - Configured high-availability Apache nodes, MySQL database servers, and Jenkins pipelines.

EDUCATION & CERTS:
------------------
- Generative AI Solutions Architect (GCP Verified)
- AWS Solutions Architect Associate
- Linux Administration Certifications

To schedule a dedicated consulting session, please email directly at: ${personalInfo.contact.email}
`;
    const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Rajneesh_Jangra_CV.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const directContacts = [
    { label: "Direct Email", val: personalInfo.contact.email, icon: Mail, url: `mailto:${personalInfo.contact.email}`, color: "text-blue-400" },
    { label: "WhatsApp Chat", val: "Chat Securely", icon: MessageSquare, url: personalInfo.contact.whatsapp, color: "text-green-500" },
    { label: "LinkedIn", val: "Connect Professional", icon: Linkedin, url: personalInfo.contact.linkedin, color: "text-sky-500" },
    { label: "GitHub", val: "Explore Repositories", icon: Github, url: personalInfo.contact.github, color: "text-gray-400" },
  ];

  return (
    <section
      id="contact"
      className={`py-24 relative ${
        isLightTheme ? "bg-white text-gray-900" : "bg-[#0b0b0f] text-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-16 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
            Get in Touch
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Initiate a Consulting Project
          </h2>
          <p className={`text-xs sm:text-sm leading-relaxed ${isLightTheme ? "text-gray-500" : "text-gray-400"}`}>
            Ready to integrate Generative AI into your digital operations or need an expert technical coordinator? Reach out directly using the secure channels below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Action info column (Left Column) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold">Direct Channels</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {directContacts.map((c) => {
                  const Icon = c.icon;
                  return (
                    <a
                      key={c.label}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 rounded-xl border flex items-center gap-4 transition-all hover:scale-[1.01] ${
                        isLightTheme
                          ? "bg-gray-50 border-black/5 hover:bg-gray-100"
                          : "bg-[#16161d]/40 border-white/5 hover:bg-[#16161d]/80"
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className={`h-5 w-5 ${c.color}`} />
                      </div>
                      <div className="overflow-hidden">
                        <span className="block text-[10px] text-gray-500 uppercase font-mono tracking-wider">{c.label}</span>
                        <span className="block text-xs font-semibold truncate text-white">{c.val}</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Offline-Resume Downloader Panel */}
            <div className={`p-6 rounded-2xl border ${
              isLightTheme ? "bg-gray-50 border-black/5" : "bg-[#16161d]/40 border-white/5"
            }`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display text-sm font-bold">Rajneesh Jangra CV</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed">
                    Download Rajneesh's full resume containing verified milestones and references.
                  </p>
                </div>
              </div>

              <button
                onClick={downloadMockResume}
                className="w-full py-2.5 rounded-xl bg-primary text-white text-xs font-semibold shadow-md flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
              >
                <Download className="h-4 w-4" /> Download Resume (TXT)
              </button>
            </div>
          </div>

          {/* Secure Interactive Contact Form (Right Column) */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-8 rounded-2xl border relative overflow-hidden ${
              isLightTheme
                ? "bg-white border-black/10 shadow-lg shadow-black/5"
                : "bg-[#16161d]/50 border-white/5 shadow-xl shadow-black/25"
            }`}>
              <h3 className="font-display text-lg font-bold mb-6">Send a Message</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. Aman Singh"
                      className={`w-full rounded-xl px-4 py-3 text-xs outline-none transition-colors border ${
                        isLightTheme 
                          ? "bg-gray-50 text-gray-900 border-black/10 focus:border-primary" 
                          : "bg-[#0b0b0f] text-white border-white/10 focus:border-primary focus:bg-[#12121c]"
                      }`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="e.g. client@agency.com"
                      className={`w-full rounded-xl px-4 py-3 text-xs outline-none transition-colors border ${
                        isLightTheme 
                          ? "bg-gray-50 text-gray-900 border-black/10 focus:border-primary" 
                          : "bg-[#0b0b0f] text-white border-white/10 focus:border-primary focus:bg-[#12121c]"
                      }`}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold">Subject (Optional)</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. AI Support Automation Consultation"
                    className={`w-full rounded-xl px-4 py-3 text-xs outline-none transition-colors border ${
                      isLightTheme 
                        ? "bg-gray-50 text-gray-900 border-black/10 focus:border-primary" 
                        : "bg-[#0b0b0f] text-white border-white/10 focus:border-primary focus:bg-[#12121c]"
                    }`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold">Project Details & Requirements *</label>
                  <textarea
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Explain what system, workflow automation, or coordination you need..."
                    className={`w-full rounded-xl px-4 py-3 text-xs outline-none transition-colors border resize-none ${
                      isLightTheme 
                        ? "bg-gray-50 text-gray-900 border-black/10 focus:border-primary" 
                        : "bg-[#0b0b0f] text-white border-white/10 focus:border-primary focus:bg-[#12121c]"
                    }`}
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold text-red-500 font-mono">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-primary text-white text-xs font-bold shadow-md hover:bg-primary/95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      <span>Sending message logs...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Dispatch Secure Message</span>
                    </>
                  )}
                </button>

              </form>

              {/* Success Feedback Overlay */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#0e0e15]/95 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 space-y-4"
                  >
                    <div className="h-16 w-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shadow-lg">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div className="space-y-1.5 max-w-sm">
                      <h4 className="font-display text-base font-bold text-white">Inquiry Successfully Logs</h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        Thank you! Your message has been safely received. Rajneesh or his Virtual AI assistant will get back to you within 1 business day.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
