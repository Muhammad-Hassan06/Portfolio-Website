import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Cpu, 
  Brain, 
  Zap, 
  CheckCircle2, 
  Sparkles, 
  Layers,
  Globe
} from 'lucide-react';
import { Github } from './Icons';

const highlights = [
  {
    icon: Code,
    title: "Full-Stack Web Development",
    description: "Building production-grade MERN (MongoDB, Express, React, Node) and PERN (PostgreSQL) web applications with high modularity and clean state management.",
    color: "from-cyan-500 to-blue-600",
    glow: "rgba(56, 189, 248, 0.15)"
  },
  {
    icon: Brain,
    title: "AI & Machine Learning Gateways",
    description: "Training predictive models, designing NLP pipelines, and architecting unified FastAPI microservices that run multi-model inference at low latency.",
    color: "from-purple-500 to-indigo-600",
    glow: "rgba(168, 85, 247, 0.15)"
  },
  {
    icon: Sparkles,
    title: "Agentic LLM Systems",
    description: "Engineering multi-agent swarms using Groq (Llama-3.3-70B), LangChain, and Tavily Search to execute autonomous web research and synthesis.",
    color: "from-amber-500 to-rose-600",
    glow: "rgba(251, 191, 36, 0.15)"
  },
  {
    icon: Zap,
    title: "Real-Time & Cloud Infrastructure",
    description: "Implementing sub-millisecond WebSocket syncing (Socket.io), ImageKit CDN media pipelines, and zero-downtime Render/Vercel serverless deployments.",
    color: "from-emerald-500 to-teal-600",
    glow: "rgba(52, 211, 153, 0.15)"
  }
];

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            Engineering Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Transforming Ideas Into <span className="text-gradient-cyan">Scalable AI & Web Systems</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            I am a full-stack engineer and AI developer focused on building intuitive user interfaces, 
            robust server microservices, and reliable artificial intelligence integrations.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 relative group overflow-hidden"
              >
                <div className="flex items-start gap-5">
                  <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bio Banner Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 glass-card rounded-2xl p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              Clean Code, Scalable Architecture & Production-First Design
            </h4>
            <p className="text-slate-400 text-sm max-w-3xl">
              From building high-concurrency Node.js REST servers to deploying multi-agent LLM systems and XGBoost regression engines, 
              I bring end-to-end technical expertise to every project.
            </p>
          </div>

          <a
            href="https://github.com/Muhammad-Hassan06"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white text-sm font-semibold flex items-center gap-2 transition-all"
          >
            <Github className="w-4 h-4 text-cyan-400" />
            Browse GitHub Profile
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
