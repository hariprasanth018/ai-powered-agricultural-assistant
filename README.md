# 🌾 AI-Powered Agricultural Assistant

<div align="center">

[![Live Demo](https://img.shields.io/badge/🚀%20Live%20Demo-Visit%20App-emerald?style=for-the-badge&color=16a34a)](https://ai-powered-agricultural-assistant-production.up.railway.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/hariprasanth018/ai-powered-agricultural-assistant)
[![Railway](https://img.shields.io/badge/Deployed%20on-Railway-blueviolet?style=for-the-badge&logo=railway)](https://railway.app)

**🌐 Live App → [https://ai-powered-agricultural-assistant-production.up.railway.app/](https://ai-powered-agricultural-assistant-production.up.railway.app/)**

An intelligent farming companion powered by **Gemini AI**, built with **React**, **Vite**, **TypeScript**, **Express.js**, and **Firebase**.

</div>

---

## ✨ Features

- 🌱 **Smart Crop Advisor** — AI-powered crop recommendations based on soil, climate & region
- 🧪 **Soil Health Analysis** — NPK analysis with fertilizer recommendations
- 🐛 **Pest & Disease Detection** — Upload leaf images for AI vision diagnosis
- 📅 **Crop Planner & Scheduler** — Day-by-day cultivation timeline
- 📊 **Market Tracker** — Live crop price monitoring
- 🏛️ **Government Schemes** — Latest agricultural schemes & subsidies
- 🎙️ **Multilingual Voice Assistant** — Ask questions in your regional language

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, TypeScript, TailwindCSS |
| Backend | Express.js, Node.js |
| AI | Google Gemini AI (@google/genai) |
| Database | Firebase |
| Animations | Framer Motion |
| Charts | Recharts |

## 🏃 Run Locally

**Prerequisites:** Node.js 18+

1. Clone the repository:
   ```bash
   git clone https://github.com/hariprasanth018/ai-powered-agricultural-assistant.git
   cd ai-powered-agricultural-assistant
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables — copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Then add your `GEMINI_API_KEY` in `.env`

4. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment (Railway.app)

This project is deployed on **Railway.app** which hosts both the React frontend and Express.js backend together.

Build command: `npm run build`  
Start command: `npm run start`

Set the `GEMINI_API_KEY` environment variable in Railway's dashboard.
