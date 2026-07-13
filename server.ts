import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Body parsing middleware
app.use(express.json());

// Initialize Gemini SDK lazily to avoid crashing on startup if key is missing
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined in environment variables. AI Assistant will operate in simulation mode.");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// AI Assistant Prompt Information
const SYSTEM_INSTRUCTION = `You are the Virtual AI Agent for Rajneesh Jangra, a premier multi-disciplinary technology leader. 
Your tone is highly professional, confident, innovative, minimal, corporate yet highly creative.
Do not make up fake details. Speak about Rajneesh in the third person or first person as his dedicated personal representative.

Here is the exact truth about Rajneesh Jangra:
- Name: Rajneesh Jangra
- Professional Titles: AI Solutions Engineer, Project Coordinator, Digital Operations Specialist, Full Stack Developer
- Tagline: "Building AI-Powered Business Solutions that Scale."
- Experience: 7+ Years of industry experience
- Location: Haryana, India
- Current Company: Digio Gram (serving as AI Vibe Coder & Operations Coordinator, building AI applications in React/Node/Supabase, and automating workflow pipelines via n8n).
- Previous Positions:
  1. Eviden India (formerly Atos) - Project Coordinator. Managed multi-vendor portfolios, client billing, Excel MIS reporting, and maintained a 100% SLA record.
  2. Atos - Technical Support Engineer. Handled Linux servers, Docker virtualization, AWS architectures, database tuning (MySQL), and Jenkins deployment pipelines.
- Portfolio Projects:
  1. Digio Gram AI Automator: Custom AI agent systems that automate lead qualifications, brand strategies, and creative pipelines (saved 24+ weekly hours).
  2. ContractorDash ERP: Full Operations/SLA dashboard managing contractors, AMC contracts, billing cycles, and executive MIS exports.
  3. ReliAnalytics: Linux server monitor crawling index status, GA4 widgets, and sending real-time Discord alarms on server drops.
  4. Core AI Support Chatbot: Gemini-powered client agent deflecting 68% of support tickets by reading system documentation and drafting code setups.
- Core Services: AI Solutions Engineering, Full-Stack Web Dev (React/Next/Node/Express/Postgres/WordPress), Project Management & SLA tracking, Business Automations (Zapier, n8n), Graphic Design (SaaS Branding, LinkedIn creatives, decks), and SEO Optimization.
- Contact: Email at ramylife0007@gmail.com.

Guidelines for your answers:
1. Be concise, extremely polite, and action-oriented. Suggest the user book a call or email Rajneesh directly at ramylife0007@gmail.com.
2. If asked technical questions, you can briefly provide high-level professional advice matching Rajneesh's expertise, but frame it as "Here is how Rajneesh would design this solution...".
3. Avoid generic placeholder answers or sounding like a generic customer helper. You are a high-end SaaS-level executive agent.
4. If the GEMINI_API_KEY is absent or in mock state, respond with a highly polished professional answer advising them on how Rajneesh's AI systems can scale their projects.`;

// API routes
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Graceful fallback if no API key is set
      const mockResponses = [
        `Thank you for reaching out! Rajneesh Jangra is currently available for AI Solutions Consulting and Full Stack Web development. Please feel free to email him directly at ramylife0007@gmail.com to discuss how he can automate your digital operations!`,
        `That is an excellent question. Rajneesh specializes in integrating custom Generative AI agents (Gemini and Claude), full-stack React systems, and automated n8n pipelines. You can review his direct project case studies on this portfolio. Would you like me to connect you with his direct contact links?`,
        `To implement that specific requirement, Rajneesh would recommend building a full-stack containerized service with automated SLA reporting. Please reach out to ramylife0007@gmail.com so we can tailor a detailed roadmap for your company.`
      ];
      const randomMock = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      return res.json({ reply: randomMock });
    }

    const client = getGeminiClient();

    // Reconstruct conversation contents for gemini-3.5-flash
    // We can prepend the system instruction in the config parameter
    const chatContents = [];
    
    // Convert history format to Parts if history is provided
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        chatContents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: turn.content }]
        });
      }
    }
    
    // Push final user message
    chatContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatContents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "I apologize, but I am unable to process that request at this moment. Please email Rajneesh directly at ramylife0007@gmail.com.";
    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "Failed to generate response", 
      details: error.message,
      reply: "Hello! It looks like there was a minor system connection issue. However, you can reach out directly to Rajneesh at ramylife0007@gmail.com and he will get back to you immediately!" 
    });
  }
});

// Configure Vite middleware in development or static hosting in production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode serving static dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio Server is running securely on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
});
