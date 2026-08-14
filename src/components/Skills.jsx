import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Palette, 
  Sparkles, 
  FileCode, 
  Layers, 
  Layout, 
  Server, 
  Zap, 
  Activity, 
  Cpu, 
  Lock, 
  Workflow, 
  Brain, 
  BrainCircuit, 
  Terminal, 
  TrendingUp, 
  MessageSquare, 
  Eye, 
  Database, 
  Cloud, 
  GitBranch, 
  Image, 
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { skillsCategories } from '../data/skillsData';

// Dynamic icon mapping
const iconMap = {
  Code2, Palette, Sparkles, FileCode, Layers, Layout,
  Server, Zap, Activity, Cpu, Lock, Workflow,
  Brain, BrainCircuit, Terminal, TrendingUp, MessageSquare, Eye,
  Database, Cloud, GitBranch, Image, CreditCard
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState(skillsCategories[0].id);

  const currentCategory = skillsCategories.find((cat) => cat.id === activeTab) || skillsCategories[0];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            Technical Stack & Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technologies & <span className="text-gradient-cyan">Skill Arsenal</span>
          </h2>
          <p className="text-slate-400 text-base">
            Modern tools, frameworks, and languages I use to construct web apps, microservices, and AI models.
          </p>
        </div>

        {/* Tab Buttons Navigation */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {skillsCategories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'text-white shadow-lg shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-slate-200 bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="skillsTab"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-xl"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Description */}
        <div className="text-center max-w-2xl mx-auto mb-10 text-slate-400 text-sm font-medium">
          {currentCategory.description}
        </div>

        {/* Skills Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentCategory.skills.map((skill, index) => {
              const IconComponent = iconMap[skill.icon] || Code2;
              return (
                <div
                  key={skill.name}
                  className="glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden group border border-slate-800"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div 
                        className="p-2.5 rounded-xl bg-slate-900 border border-slate-700/80 group-hover:scale-110 transition-transform duration-300"
                        style={{ color: skill.color }}
                      >
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-white text-base group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden p-0.5 border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ 
                        background: `linear-gradient(90deg, ${skill.color}, #38bdf8)` 
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Skills;
