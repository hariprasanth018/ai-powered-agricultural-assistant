import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Gemini Initialization
let aiClient: GoogleGenAI | null = null;

function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not set. Google Gen AI calls will fail.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key-to-prevent-startup-crash",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Gemini Crop Recommendation
app.post("/api/ai/crop-recommendation", async (req, res) => {
  try {
    const { soilType, ph, temperature, rainfall, season, region } = req.body;
    const prompt = `As a smart agriculture expert, recommend the best crops for a farmer with the following conditions:
    Soil Type: ${soilType}
    pH Level: ${ph}
    Temperature: ${temperature}°C
    Rainfall: ${rainfall}mm
    Season: ${season}
    Region: ${region}

    Provide a JSON response with:
    1. recommendations (array of objects with 'cropName', 'confidence' (percentage), 'expectedYield' (e.g. "2.5 tons/acre"), 'reason')
    2. farmingTips (array of strings)
    3. precautions (array of strings)`;

    const result = await getAi().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(result.text || "{}"));
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to generate recommendations" });
  }
});

// Gemini Soil Health Analysis
app.post("/api/ai/soil-analysis", async (req, res) => {
  try {
    const { nitrogen, phosphorus, potassium, ph } = req.body;
    const prompt = `Analyze soil health based on these NPK values and pH:
    Nitrogen (N): ${nitrogen}
    Phosphorus (P): ${phosphorus}
    Potassium (K): ${potassium}
    pH: ${ph}

    Provide a JSON response with:
    1. healthScore (0-100)
    2. nutrientDeficiency (string description)
    3. fertilizerRecommendations (array of strings)
    4. organicAlternatives (array of strings)
    5. soilImprovementSuggestions (array of strings)`;

    const result = await getAi().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(result.text || "{}"));
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to analyze soil health" });
  }
});

// Gemini Pest Detection (Vision) - Simplified for base64 images
app.post("/api/ai/detect-pest", async (req, res) => {
  try {
    const { imageBase64 } = req.body; // Base64 encoded image
    if (!imageBase64) return res.status(400).json({ error: "No image provided" });

    const prompt = `Analyze this crop leaf image for pests or diseases. 
    Identify the disease name, pest type, severity level (Low, Medium, High), 
    and provide prevention methods, organic solutions, and recommended pesticides.
    
    Response format (JSON):
    {
      "diseaseName": "...",
      "pestType": "...",
      "severity": "...",
      "prevention": ["..."],
      "organicSolutions": ["..."],
      "recommendedPesticides": ["..."],
      "safetyPrecautions": ["..."]
    }`;

    const result = await getAi().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { text: prompt },
          { inlineData: { mimeType: "image/jpeg", data: imageBase64 } }
        ]
      },
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(result.text || "{}"));
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to detect pests" });
  }
});

// Gemini Multilingual Voice Assistant
app.post("/api/ai/assistant", async (req, res) => {
  try {
    const { query, language } = req.body;
    const prompt = `You are AGRI AI, a helpful agricultural assistant for Indian farmers. 
    The farmer is asking in ${language}: "${query}"
    Provide a helpful, precise reply in ${language}.
    If asked about farming techniques, pests, or market prices, be informative.
    Keep it simple and empathetic.`;

    const result = await getAi().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt
    });

    res.json({ reply: result.text });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to process query" });
  }
});

// Gemini Crop Plan & Scheduler
app.post("/api/ai/crop-scheduler", async (req, res) => {
  try {
    const { cropName, sowingDate, farmingMethod, soilType } = req.body;
    
    const prompt = `As an expert agricultural planner with specialization in Indian regional farming, create a comprehensive day-by-day and month-by-month cultivation schedule for:
    Crop: ${cropName}
    Estimated Sowing Date: ${sowingDate || "Immediate"}
    Farming Method: ${farmingMethod}
    Soil Type: ${soilType}
    
    You MUST output valid JSON format conforming exactly to this schema:
    {
      "cropName": "Name of the crop",
      "durationDays": 120,
      "sowingSeason": "Best season e.g. Kharif (June-July) or Rabi",
      "methods": {
        "soilPrep": "Specific details of soil prep and ploughing matching the crop",
        "sowing": "Sowing depth, spacing, and nurseries preparation if applicable",
        "irrigation": "Water requirement details and cycle",
        "harvest": "Indicators that the crop is fully mature and harvest steps"
      },
      "monthlyGuide": [
        {
          "month": "Month 1",
          "title": "Topic/Stage name (e.g. Nursery and Transplanting)",
          "tasks": ["Task item 1", "Task item 2"]
        }
      ],
      "dailyTimeline": [
        {
          "dayRange": "Days -5 to 0",
          "stage": "Bed Preps & Basal Feed",
          "action": "Description of action items for this range",
          "fertilizer": "Specific organic or conventional nutrition recommendations",
          "importance": "High"
        }
      ]
    }
    
    Provide realistic numbers and detailed, helpful advice on methods to grow, weeding, eco-friendly fertilizers, and harvest times. Provide 3-5 monthly milestone blocks, and 5-8 chronological day ranges starting from Day -5 to Day of harvest.`;

    const result = await getAi().models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    res.json(JSON.parse(result.text || "{}"));
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to generate plan" });
  }
});

// Vite Middleware for development
async function startServer() {
  const isProd = process.env.NODE_ENV === "production";
  const distPath = path.join(process.cwd(), 'dist');
  const hasDist = fs.existsSync(distPath) && fs.existsSync(path.join(distPath, 'index.html'));

  if (!isProd || !hasDist) {
    console.log("Starting server in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    // Add explicit fallback for index.html transform in dev
    app.get('*', async (req, res, next) => {
      if (req.originalUrl.startsWith('/api')) {
        return next();
      }
      try {
        const templatePath = path.resolve(process.cwd(), 'index.html');
        if (!fs.existsSync(templatePath)) {
          return res.status(404).send("index.html not found in root");
        }
        const template = await fs.promises.readFile(templatePath, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    console.log("Starting server in PRODUCTION mode, serving static files...");
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const isAiStudio = process.env.DISABLE_HMR === "true";
  const startPort = isAiStudio ? 3000 : (process.env.PORT ? parseInt(process.env.PORT, 10) : 3000);

  function tryListen(port: number) {
    const server = app.listen(port, "0.0.0.0");

    server.on("listening", () => {
      console.log(`\n==========================================================`);
      console.log(`🌱 AGRI AI Server is now running!`);
      console.log(`----------------------------------------------------------`);
      console.log(`👉 Open your web browser and navigate to:`);
      console.log(`   http://localhost:${port}`);
      console.log(`   or http://127.0.0.1:${port}`);
      console.log(`==========================================================\n`);
    });

    server.on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        if (isAiStudio) {
          console.error(`❌ Port ${port} is in use in AI Studio. This should not happen.`);
        } else {
          console.warn(`⚠️ Port ${port} is in use on your machine. Trying port ${port + 1}...`);
          tryListen(port + 1);
        }
      } else {
        console.error("❌ Server startup error:", err);
      }
    });
  }

  tryListen(startPort);
}

startServer();
