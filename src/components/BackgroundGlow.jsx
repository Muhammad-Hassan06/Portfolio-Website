import React from 'react';

const BackgroundGlow = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Top Left Cyan Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] animate-pulse-glow" />
      
      {/* Top Right Purple Glow */}
      <div className="absolute top-20 -right-40 w-[30rem] h-[30rem] bg-purple-600/15 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: '2s' }} />

      {/* Center Background Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-indigo-600/10 rounded-full blur-[160px]" />

      {/* Bottom Right Emerald Glow */}
      <div className="absolute -bottom-40 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
    </div>
  );
};

export default BackgroundGlow;
