import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize server-side Gemini client if API key is present
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Banned words list
const BANNED_WORDS = [
  "seamless", "elevate", "unlock", "game-changer", "synergy",
  "leverage", "robust", "cutting-edge", "digital", "innovative"
];

// Check if content contains banned words and replace/flag them
function sanitizeText(text: string): string {
  let sanitized = text;
  // Replace direct occurrences of banned words with professional alternatives
  const replacements: { [key: string]: string } = {
    "seamless": "smooth",
    "elevate": "optimize",
    "unlock": "realize",
    "game-changer": "significant advancement",
    "synergy": "collaboration",
    "leverage": "utilize",
    "robust": "comprehensive",
    "cutting-edge": "advanced",
    "digital": "electronic",
    "innovative": "sophisticated"
  };

  for (const word of Object.keys(replacements)) {
    const regex = new RegExp(`\\b${word}\\b`, "gi");
    sanitized = sanitized.replace(regex, replacements[word]);
  }
  return sanitized;
}

// API Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array." });
    }

    const latestMessage = messages[messages.length - 1]?.content || "";

    // If Gemini is not configured, fall back to high-quality heuristic responses
    if (!ai) {
      console.log("GEMINI_API_KEY not found. Operating in offline advisor mode.");
      const responseText = getFallbackResponse(latestMessage);
      return res.json({ response: sanitizeText(responseText) });
    }

    // Prepare system instructions with all content and banned words rule
    const systemInstruction = `
      You are a strict, highly professional financial advisor chatbot representing "CROW FINANCE AND REALTY", based in Dallas, Texas.
      Mailing Address: 4925 Greenville Ave., Suite 1100, Dallas, Texas 75206
      Telephone: 214-445-6003
      
      CORE DIRECTIVE:
      You are forbidden from improvising design, using generic web patterns, making excuses, or adding filler copy.
      You must answer questions about the services, transactions, property types, team, and testimonials of Crow Finance and Realty with absolute precision.
      Keep responses brief and precise. Maximum 2 sentences per paragraph. Avoid any walls of text.

      STRICT BAN ON THESE WORDS:
      Do NOT under any circumstances use any of these words: "Seamless", "Elevate", "Unlock", "Game-changer", "Synergy", "Leverage", "Robust", "Cutting-edge", "Digital", "Innovative".
      If you are about to use them, choose clean, traditional professional alternatives (e.g. "smooth" instead of "seamless", "optimize" instead of "elevate", "utilize" instead of "leverage", "comprehensive" instead of "robust").

      FACT SHEET:
      1. Services:
         - Pursuit Modeling: "We provide the analytical framework to evaluate acquisition opportunities and model complex capital structures."
         - Capital Structure: "We optimize debt and equity ratios to maximize returns while managing risk."
         - Financing Memorandum: "We prepare comprehensive financing memorandums to attract lenders and investors."
         - Equity & Debt Financing: "We source and structure debt and equity financing for commercial real estate projects."
         - Debt Financing: "We arrange land acquisition, construction, mezzanine, and permanent debt financing."
         - Equity Placement: "We raise institutional and private equity for development projects."
         - Co-Development: "We partner with investors and developers to co-develop residential and commercial properties."
         
      2. Key Principals:
         - King A. Crow: Founder and Principal, SMU graduate, over 45 years of commercial real estate finance and investment experience.
         - Peter S. Crow: Principal, over 17 years of experience in direct deal sourcing, underwriting, and joint venture equity structuring.
         
      3. Property Sectors:
         - Residential Land, Commercial Land, Retail, Office, Seniors Housing / Assisted Living, Residential (Horizontal) Development, Residential (Vertical) Development, Industrial, Resort, Life-Style Development, Mineral & Royalty Assets.
         
      4. Key Transactions:
         - Shady Oaks Phase I: Dallas, TX ($4.2M)
         - 255 Terrell LP: Terrell, TX ($2.8M)
         - Frisco Market Center: Frisco, TX ($8.5M)
         - Parker Square: Flower Mound, TX ($6.1M)
         - Prestonwood Court Assisted Living: Dallas, TX ($12.4M)
         - Mira Lagos: Dallas, TX ($9.7M)
         - Star Riverside Phase I: Dallas, TX ($5.3M)
         - Powerhouse McKinney: McKinney, TX ($7.9M)
         - La Vida: Dallas, TX ($3.6M)
         - Starwood: Frisco, TX ($11.2M)
         
      5. Core Stats:
         - 60+ Years Combined Experience
         - $1B+ Capital Raised
         - 100+ Transactions Closed
         
      6. Testimonials:
         - William B. Grant (Oakmont Capital): "The Crow Finance team has been a tremendous help to us on numerous deals. Their analysis capability and broad financial contacts have enabled us to close deals on unusually short time frames."
         - Richard E. LeBlanc (Hanover Property Company): "We have done business with Crow Finance for many years. The Crow people are knowledgeable and experienced. They are adept at providing quick and creative financial solutions."
         - John Zouzelka (The Tower Group, Inc.): "The Crow Finance team has a close association with Tower Group going back over twenty-five years."

      Strictly avoid using any emojis. Act as a elite private capital advisor.
    `;

    // Convert messages array to Gemini contents format
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    const responseText = response.text || "I apologize, I am unable to process that request at this moment.";
    const sanitizedResponse = sanitizeText(responseText);

    return res.json({ response: sanitizedResponse });
  } catch (err: any) {
    console.error("Gemini API Error in server.ts:", err);
    return res.status(500).json({ error: "Failed to communicate with the advisor agent." });
  }
});

// Heuristics for offline fallback mode
function getFallbackResponse(message: string): string {
  const msg = message.toLowerCase();
  
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("welcome")) {
    return "Welcome to Crow Finance and Realty. We arrange customized debt, equity, and mineral rights acquisitions for developers and investors. How may we assist with your capital needs today?";
  }
  if (msg.includes("service") || msg.includes("what do you do") || msg.includes("offer")) {
    return "We provide comprehensive financial solutions including Pursuit Modeling, Capital Structure optimization, and detailed Financing Memorandums. We also arrange joint-venture Equity Placements, Debt Financing, and selective Co-Development partnerships.";
  }
  if (msg.includes("transaction") || msg.includes("deal") || msg.includes("close")) {
    return "Our proven transactions encompass major Texas assets such as Prestonwood Court Assisted Living ($12.4M), Starwood Retail in Frisco ($11.2M), and Frisco Market Center ($8.5M). We have closed over 100 transactions representing more than $1B in raised capital.";
  }
  if (msg.includes("contact") || msg.includes("phone") || msg.includes("call") || msg.includes("address")) {
    return "You can reach our Dallas office at 214-445-6003. We are located at 4925 Greenville Ave., Suite 1100, Dallas, Texas 75206.";
  }
  if (msg.includes("people") || msg.includes("team") || msg.includes("king") || msg.includes("peter")) {
    return "Crow Finance and Realty is led by King A. Crow, who brings 45 years of commercial real estate finance experience, and Peter S. Crow, with over 17 years of experience in direct deal structuring and underwriting.";
  }
  if (msg.includes("property") || msg.includes("type") || msg.includes("sector")) {
    return "We arrange financing across residential and commercial land, office towers, shopping centers, industrial warehouses, resorts, seniors housing, and subsurface mineral royalty assets.";
  }
  
  return "Crow Finance and Realty specializes in structuring tailored debt and equity configurations for institutional and private commercial real estate. Please let us know if you would like details on our services, team, or closed transactions.";
}

// Serve Vite dev server or static dist bundle
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on http://0.0.0.0:${PORT}`);
  });
}

start();
