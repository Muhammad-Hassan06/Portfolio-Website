import React from 'react';
import BackgroundGlow from './components/BackgroundGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 relative overflow-x-hidden selection:bg-cyan-500 selection:text-white">
      {/* Ambient background glowing orbs & grid */}
      <BackgroundGlow />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10 space-y-10 sm:space-y-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
