export const projectsData = [
  {
    id: "ai-model-backend",
    title: "AI_MODEL_BACKEND",
    subtitle: "Production-Grade 9-Model Microservice Gateway",
    category: "AI & ML",
    categoryTag: "ai",
    description: "Production-grade FastAPI microservice gateway hosting 9 machine learning & deep learning models (Fraud Detection, Computer Vision, NLP, ANN/CNN) under a single architecture optimized for Render cloud deployment.",
    longDescription: "AI_MODEL_BACKEND consolidates multiple specialized AI services into one high-performance FastAPI microservice gateway. Features custom preprocessing pipelines, model warmups, async request queues, and auto-swagger documentation for seamless integration with frontend applications.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    tags: ["FastAPI", "Python", "Scikit-Learn", "PyTorch", "Render", "Swagger", "Docker"],
    github: "https://github.com/Muhammad-Hassan06/AI_MODEL_BACKEND",
    demo: "https://ai-model-backend.onrender.com",
    featured: true,
    stats: { models: "9 Deployed", uptime: "99.9%", latency: "<150ms" },
    highlights: [
      "Unified 9 separate ML/DL models into a low-latency FastAPI gateway",
      "Includes Credit Card Fraud detection, Computer Vision, NLP & Neural Networks",
      "Zero-downtime health checks & automated CORS origin control",
      "Optimized RAM footprint for free-tier Render serverless constraints"
    ]
  },
  {
    id: "beatwave",
    title: "BeatWave - Spotify Clone",
    subtitle: "Full-Stack Music Streaming & Audio Platform",
    category: "Full-Stack",
    categoryTag: "fullstack",
    description: "A full-stack Spotify music streaming clone built with MERN (MongoDB, Express, React 19, Node.js). Features seamless audio playback, ImageKit cloud audio/image uploads, and JWT authentication.",
    longDescription: "BeatWave is an immersive music platform featuring audio streaming controls, custom playlist creation, album discovery, persistent queue state, ImageKit audio CDN integration, responsive audio visualization, and production deployment on Render & Vercel.",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
    tags: ["React 19", "Node.js", "Express", "MongoDB", "ImageKit", "Tailwind CSS", "Vite"],
    github: "https://github.com/Muhammad-Hassan06/BeatWave",
    demo: "https://beatwave-music.vercel.app",
    featured: true,
    stats: { streams: "Lossless Audio", storage: "ImageKit CDN", auth: "JWT & Cookies" },
    highlights: [
      "Custom HTML5 audio player hook with smooth progress scrubbing & volume control",
      "ImageKit media integration for high-speed cloud track & artwork uploads",
      "Persistent state management for currently playing track across SPA routes",
      "Secure cookie-based authentication with SameSite/CORS cross-domain setup"
    ]
  },
  {
    id: "researchmind-ai",
    title: "ResearchMind-AI",
    subtitle: "Autonomous Multi-Agent Research Swarm",
    category: "AI & ML",
    categoryTag: "ai",
    description: "Autonomous multi-agent research platform powered by Groq (Llama-3.3-70B), LangChain & Tavily Search. Coordinates a 4-agent swarm to search, scrape, synthesize, and peer-review deep topics.",
    longDescription: "ResearchMind AI automates comprehensive literature and market research. It deploys four collaborative LLM agents: a Query Planner, Web Scraper & Retriever, Synthesis Analyst, and Peer Reviewer. Generates structured markdown reports with verifiable web citations.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
    tags: ["Groq Llama-3.3", "LangChain", "Tavily AI", "Python", "React", "Tailwind"],
    github: "https://github.com/Muhammad-Hassan06/ResearchMind-AI",
    demo: "https://researchmind-ai.vercel.app",
    featured: true,
    stats: { speed: "~5s Generation", agents: "4 Swarm Agents", search: "Tavily API" },
    highlights: [
      "4-Agent architecture: Planner, Researcher, Synthesizer, and Evaluator",
      "Ultra-fast inference via Groq Llama-3.3-70B Versatile engine",
      "Automatic source verification and inline markdown citation builder",
      "Downloadable research reports with executive summaries & action points"
    ]
  },
  {
    id: "email-guard-ai",
    title: "Email-Guard-AI",
    subtitle: "NLP Spam & Phishing Detection Platform",
    category: "AI & ML",
    categoryTag: "ai",
    description: "NLP platform that classifies emails and messages as Spam/Phishing or Legitimate (Ham) with 96.7% accuracy using Scikit-Learn TF-IDF, Logistic Regression, and FastAPI backend.",
    longDescription: "Email Guard AI protects users against cyber threats by evaluating raw text and email headers. Built with TF-IDF vectorization, custom text cleanup pipelines, model persistence, and an interactive diagnostic web interface.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    tags: ["Scikit-Learn", "FastAPI", "Python", "TF-IDF", "React", "NLP"],
    github: "https://github.com/Muhammad-Hassan06/Email-Guard-AI",
    demo: "https://email-guard-ai.onrender.com",
    featured: false,
    stats: { accuracy: "96.7%", vectorizer: "TF-IDF 5K", inference: "<20ms" },
    highlights: [
      "High accuracy classification of spam and phishing vectors",
      "FastAPI endpoint for real-time text analysis and probability score",
      "Interactive UI with keyword extraction and risk breakdown",
      "Tested on SMS Spam Collection and Enron email datasets"
    ]
  },
  {
    id: "checkmateio",
    title: "CheckmateIO",
    subtitle: "Real-Time Multiplayer Chess Engine",
    category: "Realtime Apps",
    categoryTag: "realtime",
    description: "Real-time multiplayer chess platform built with Node.js, Express, Socket.io, & Chess.js. Features sub-millisecond game state syncing, turn validation, player roles, and interactive board.",
    longDescription: "CheckmateIO enables instant online chess battles across two browsers. Provides spectator mode, FEN notation export, move history timeline, check/checkmate detection, timer synchronization, and automatic disconnection recovery.",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=800&q=80",
    tags: ["Node.js", "Socket.io", "Chess.js", "Express", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Muhammad-Hassan06/CheckmateIO",
    demo: "https://checkmate-io.onrender.com",
    featured: false,
    stats: { latency: "<10ms WebSocket", sync: "Chess.js FEN", mode: "PvP & Spectate" },
    highlights: [
      "Sub-millisecond WebSocket game state broadcast via Socket.io",
      "Move validation and game status tracking with Chess.js engine",
      "Dynamic player assignment (White/Black/Spectator) per match room",
      "Interactive drag-and-drop board with move indicator highlights"
    ]
  },
  {
    id: "valuhome-ai",
    title: "ValuHome AI - House Price Predictor",
    subtitle: "Machine Learning Real Estate Valuation",
    category: "AI & ML",
    categoryTag: "ai",
    description: "Intelligent real estate valuation platform powered by XGBoost Regression! Predicts California home prices based on block-group demographics, income, rooms & location coordinates.",
    longDescription: "ValuHome AI bridges machine learning and property valuation. Utilizes feature engineering on latitude/longitude, median income, room density, and housing age to output accurate property price estimates with interactive geographical inputs.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    tags: ["XGBoost", "Python", "FastAPI", "React", "Tailwind CSS", "Leaflet Maps"],
    github: "https://github.com/Muhammad-Hassan06/02-house-price-prediction",
    demo: "https://valuhome-ai.vercel.app",
    featured: false,
    stats: { algorithm: "XGBoost", r2Score: "0.84 R²", dataset: "20.6K Records" },
    highlights: [
      "XGBoost regressor tuned with hyperparameter grid search",
      "Interactive map input picker with dynamic coordinate geocoding",
      "Demographic impact breakdown chart for user parameters",
      "Decoupled static React deployment on Vercel with FastAPI backend"
    ]
  },
  {
    id: "quickai-saas",
    title: "QuickAI - PERN AI SaaS",
    subtitle: "All-in-One AI Productivity Platform",
    category: "Full-Stack",
    categoryTag: "fullstack",
    description: "PERN-stack AI SaaS platform offering object removal, ATS resume optimization, AI article generator, and background removal tools powered by PostgreSQL, Express, React & Node.",
    longDescription: "QuickAI features 6 generative AI tools under one subscription platform. Integrates PostgreSQL database for user usage metrics, image inpainting algorithms for background object eraser, and PDF text parsing for ATS resume scoring.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    tags: ["PostgreSQL", "Express", "React", "Node.js", "Tailwind CSS", "Groq AI"],
    github: "https://github.com/Muhammad-Hassan06",
    demo: "https://quickai-saas.vercel.app",
    featured: false,
    stats: { tools: "6 AI Suite", database: "PostgreSQL", auth: "JWT Session" },
    highlights: [
      "Canvas-based image mask generator for object removal inpainting",
      "ATS resume scanner with keyword density & formatting tips",
      "User credit quota system managed via Neon PostgreSQL DB",
      "Responsive glassmorphism dashboard with usage analytics"
    ]
  },
  {
    id: "gocart-marketplace",
    title: "GoCart Multi-Vendor Marketplace",
    subtitle: "AI-Powered E-Commerce Platform",
    category: "Full-Stack",
    categoryTag: "fullstack",
    description: "Full-stack multi-vendor e-commerce marketplace featuring Clerk Auth, Neon PostgreSQL, Inngest background workers, Stripe payment processing, and ImageKit media management.",
    longDescription: "GoCart is a modern multi-vendor commerce platform where vendors manage storefronts and customers enjoy seamless checkout. Built with modern backend workflows using Inngest event queues and webhook processing.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "Clerk", "PostgreSQL", "Stripe", "Inngest", "Tailwind"],
    github: "https://github.com/Muhammad-Hassan06",
    demo: "https://gocart-marketplace.vercel.app",
    featured: false,
    stats: { payments: "Stripe Webhooks", auth: "Clerk Social", queue: "Inngest Event Swarm" },
    highlights: [
      "Vendor dashboard for inventory management & sales reporting",
      "Stripe checkout integration with secure webhook secret validation",
      "Event-driven background order emails using Inngest workers",
      "Multi-filtering product search with instant pagination"
    ]
  }
];
