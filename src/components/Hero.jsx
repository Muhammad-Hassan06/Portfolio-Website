import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Mail, 
  Terminal, 
  Sparkles, 
  Code2, 
  Cpu, 
  CheckCircle2, 
  Download,
  ExternalLink,
  Zap
} from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { heroStats } from '../data/experienceData';

const roles = [
  "Full-Stack Web Architect (MERN/PERN)",
  "AI & Machine Learning Engineer",
  "FastAPI Multi-Model Microservices Dev",
  "Autonomous Agentic Systems Developer"
];

const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Status Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-inner"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase">
                Available for New Projects & Engineering Roles
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Hi, I'm <span className="text-gradient-cyan">Muhammad Hassan</span>
              </h1>
              
              {/* Dynamic Role Rotator */}
              <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start">
                <motion.span
                  key={currentRoleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="text-lg sm:text-2xl font-semibold text-cyan-400 font-mono flex items-center gap-2"
                >
                  <Sparkles className="w-5 h-5 text-yellow-400 animate-spin-slow" />
                  {roles[currentRoleIndex]}
                </motion.span>
              </div>

              <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Passionate software engineer specializing in building modern full-stack web applications, 
                deploying production multi-model AI gateways, and crafting sub-second real-time platforms. 
                Proven track record with 58+ GitHub repositories and production-ready deployments.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white font-semibold text-sm shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2.5"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-slate-800 hover:border-slate-700 transition-all duration-200 flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                Contact Me
              </a>

              <a
                href="https://github.com/Muhammad-Hassan06"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all duration-200"
                title="View GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-hassan-0b32a93a5/"
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 transition-all duration-200"
                title="View LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </motion.div>

            {/* Hero Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80"
            >
              {heroStats.map((stat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm text-center lg:text-left">
                  <div className={`text-xl sm:text-2xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Interactive Code Terminal / Visual Box */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Glowing Accent behind terminal */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 opacity-30 blur-xl animate-pulse-glow" />

            <div className="relative glass-card rounded-2xl border border-slate-700/60 shadow-2xl overflow-hidden">
              
              {/* Window Titlebar */}
              <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>hassan@dev-system:~</span>
                </div>
                <div className="w-12" />
              </div>

              {/* Terminal Code Body */}
              <div className="p-5 font-mono text-xs sm:text-sm space-y-3 leading-relaxed text-slate-300 bg-[#090d16]">
                <div className="flex items-center gap-2 text-emerald-400">
                  <span>$</span>
                  <span>curl -s https://api.hassan.dev/profile</span>
                </div>

                <div className="text-slate-400 pl-3 border-l-2 border-slate-800 space-y-1">
                  <p><span className="text-cyan-400">"engineer"</span>: <span className="text-amber-300">"Muhammad Hassan"</span>,</p>
                  <p><span className="text-cyan-400">"status"</span>: <span className="text-emerald-400">"Building high-performance software"</span>,</p>
                  <p><span className="text-cyan-400">"stack"</span>: [</p>
                  <p className="pl-4 text-purple-300">"React 19", "FastAPI", "Node.js", "Python",</p>
                  <p className="pl-4 text-purple-300">"MongoDB", "PostgreSQL", "Groq Llama-3.3"</p>
                  <p>],</p>
                  <p><span className="text-cyan-400">"highlights"</span>: [</p>
                  <p className="pl-4 text-yellow-300 font-semibold">"9-Model AI Gateway Deployed",</p>
                  <p className="pl-4 text-yellow-300 font-semibold">"Spotify MERN Lossless Streaming",</p>
                  <p className="pl-4 text-yellow-300 font-semibold">"Realtime Socket.io Chess Engine"</p>
                  <p>]</p>
                </div>

                <div className="pt-2 flex items-center gap-2 text-slate-400">
                  <span className="text-emerald-400">$</span>
                  <span>npm run deploy --env=production</span>
                </div>
                <div className="text-emerald-400 font-semibold text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Build succeeded! Server live at 100% health.</span>
                </div>
              </div>

              {/* Tech Badges Footer in Terminal */}
              <div className="px-5 py-3 bg-slate-900/60 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-cyan-300">
                  <Zap className="w-3.5 h-3.5" /> High Performance
                </span>
                <span className="font-mono text-purple-400">v3.6.0-stable</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
