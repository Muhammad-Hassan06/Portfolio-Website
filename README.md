# ⚡ ApexFolio AI — Animated Developer Portfolio

> ⚡ ApexFolio AI — A high-performance, animated developer portfolio showcasing MERN/PERN full-stack platforms, 9-model FastAPI AI microservices & agentic swarms! Built with React 19, Vite, Tailwind CSS v4 & Framer Motion. 🚀✨

---

## 🌟 Overview

**ApexFolio AI** is a state-of-the-art developer portfolio engineered to showcase production-grade full-stack web applications, FastAPI multi-model microservices, and autonomous LLM agentic systems. Built with modern web standards, it features glassmorphism aesthetics, dynamic dark mode, micro-animations, and interactive project breakdown modals.

---

## ✨ Key Features

- ⚡ **Interactive Hero Section:** Dynamic role text rotator, real-time stats counter, and simulated developer terminal widget.
- 🎨 **Glassmorphism UI Design:** Sleek dark-theme aesthetics built with custom Tailwind CSS v4 utilities and ambient glow backdrops.
- 🎯 **Tabbed Skill Arsenal:** Interactive categorization (*Frontend, Backend & APIs, AI & Machine Learning, Databases & DevOps*) with animated progress indicators.
- 📁 **Filterable Projects Showcase:** Instant search & category filters (*All, Full-Stack, AI & ML, Realtime Apps*) displaying real GitHub repositories (`AI_MODEL_BACKEND`, `BeatWave`, `ResearchMind-AI`, `Email-Guard-AI`, `CheckmateIO`, `ValuHome AI`, `QuickAI PERN SaaS`, `GoCart Marketplace`).
- 🔍 **Architecture Detail Modals:** Clickable project drawers with technical highlights, tech tags, live demo links, and source code shortcuts.
- ⏳ **Milestones Roadmap:** Interactive vertical career & education timeline with glowing node indicators.
- 📬 **Interactive Contact System:** One-click email copy button, response time badges, and contact form with confetti fireworks celebration upon submission.
- 📱 **100% Mobile Responsive:** Fluid navigation drawer with spring animations and viewport scaling.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Framework** | React 19, Vite |
| **Styling & Design System** | Tailwind CSS v4, Custom Glassmorphism, Plus Jakarta Sans Font |
| **Animations** | Framer Motion, Canvas Confetti |
| **Icons & Media** | Custom SVG Icons, Lucide React Icons |
| **Deployment & Hosting** | Vercel (Frontend), Render (Backend AI Services) |

---

## 📁 Repository Structure

```text
Portfolio Website/
├── public/                # Static assets & favicons
├── src/
│   ├── components/        # Reusable UI Components
│   │   ├── Navbar.jsx         # Header nav & mobile drawer
│   │   ├── Hero.jsx           # Animated intro & code terminal
│   │   ├── About.jsx          # Engineering philosophy & pillars
│   │   ├── Skills.jsx         # Skill categories & animated bars
│   │   ├── Projects.jsx       # Project showcase grid & filters
│   │   ├── ProjectModal.jsx   # Expanded architecture detail drawer
│   │   ├── Experience.jsx     # Vertical timeline roadmap
│   │   ├── Contact.jsx        # Direct contact form & email copy
│   │   ├── Footer.jsx         # Footer branding & back-to-top
│   │   ├── Icons.jsx          # Custom SVG brand icons
│   │   └── BackgroundGlow.jsx # Ambient background lighting
│   ├── data/              # Configuration & Project Datasets
│   │   ├── projectsData.js    # Featured GitHub projects data
│   │   ├── skillsData.js      # Skill categories & ratings
│   │   └── experienceData.js  # Timeline items & hero metrics
│   ├── App.jsx            # Main App assembly
│   ├── index.css          # Tailwind CSS v4 setup & custom utilities
│   └── main.jsx           # Application root entry
├── index.html             # HTML entry with Google Fonts & SEO tags
├── vite.config.js         # Vite configuration with @tailwindcss/vite
├── package.json           # Project dependencies & scripts
└── README.md              # Project documentation
```

---

## 🚀 Quick Start (Local Development)

### 1. Clone the Repository
```bash
git clone https://github.com/Muhammad-Hassan06/Portfolio-Website.git
cd "Portfolio Website"
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```

---

## 🌐 Free Hosting Guide (Vercel & Render)

### 🔹 Step 1: Push Project to GitHub
1. Create a new repository on GitHub (e.g., `Portfolio-Website`).
2. Run the following commands in terminal:
```bash
git init
git add .
git commit -m "Initial commit: Animated Portfolio Website"
git branch -M main
git remote add origin https://github.com/Muhammad-Hassan06/Portfolio-Website.git
git push -u origin main
```

---

### 🔹 Step 2: Deploy Frontend on Vercel (100% Free)
1. Go to [Vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **"Add New Project"** -> **"Import Git Repository"**.
3. Select your `Portfolio-Website` repository.
4. Framework Preset will be automatically detected as **Vite**.
5. Keep default settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **"Deploy"**. Your portfolio will be live at `https://portfolio-website-xxxx.vercel.app` in under 1 minute!

---

### 🔹 Step 3: Deploy Backend / AI Microservices on Render (100% Free)
If your portfolio links to backend API gateways (e.g., `AI_MODEL_BACKEND` or `BeatWave` Node server):
1. Go to [Render.com](https://render.com) and log in.
2. Click **"New +"** -> **"Web Service"**.
3. Connect your GitHub repository.
4. Select environment (Node.js or Python/FastAPI):
   - **Build Command:** `pip install -r requirements.txt` (FastAPI) or `npm install` (Node)
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT` or `node server.js`
5. Select **Free Tier**.
6. Click **"Create Web Service"**.

---

## 📜 License

This project is open-source under the [MIT License](LICENSE). Feel free to adapt and customize it for your own personal developer portfolio!
