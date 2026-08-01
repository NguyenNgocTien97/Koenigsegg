import React, { useState, useEffect } from 'react';
import { Sparkles, FastForward } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Smooth progress increment from 0 to 100% over ~2.2 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Quadratic acceleration curve for hypercar launch feel
        const increment = Math.max(1, Math.floor(Math.random() * 6) + Math.floor(prev / 15));
        const next = prev + increment;
        return next > 100 ? 100 : next;
      });
    }, 35);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const exitTimer = setTimeout(() => {
        setIsExiting(true);
      }, 300);

      const completeTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 900);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(completeTimer);
      };
    }
  }, [progress, onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 400);
  };

  // Compute RPM based on progress (0 to 8500 RPM)
  const currentRpm = Math.floor((progress / 100) * 8500);

  // Status message based on progress stage
  const getStatusText = () => {
    if (progress < 25) return 'INITIALIZING FREEVALVE™ TWIN-TURBO V8 ENGINE...';
    if (progress < 55) return 'ENGAGING 9-SPEED LIGHT SPEED TRANSMISSION (LST)...';
    if (progress < 85) return 'ACTIVATING GHOST SQUADRON ACTIVE AERODYNAMICS...';
    return 'READY FOR HYPERCAR LAUNCH';
  };

  // SVG Gauge calculations (270 degree arc)
  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75; // 270 deg
  const strokeDashoffset = arcLength - (arcLength * progress) / 100;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center overflow-hidden transition-all duration-700 ease-in-out ${
        isExiting ? 'opacity-0 scale-105 pointer-events-none filter blur-sm' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Ambient Grid & Gold Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute top-8 right-8 flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-900/80 border border-neutral-800 hover:border-yellow-500/50 text-neutral-400 hover:text-yellow-400 text-xs font-mono tracking-widest uppercase transition-all duration-300 backdrop-blur-md cursor-pointer group"
      >
        <span>Skip Intro</span>
        <FastForward size={13} className="group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Main Tachometer Container */}
      <div className="relative flex flex-col items-center justify-center">
        {/* Tachometer Arc SVG */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
          <svg className="w-full h-full -rotate-135 transform" viewBox="0 0 220 220">
            {/* Outer Track Arc */}
            <circle
              cx="110"
              cy="110"
              r={radius}
              className="stroke-neutral-800/80"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={`${arcLength} ${circumference}`}
              strokeLinecap="round"
            />
            {/* Animated Gauge Sweep */}
            <circle
              cx="110"
              cy="110"
              r={radius}
              className="stroke-yellow-400 transition-all duration-150 ease-out shadow-[0_0_20px_#ffd700]"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={`${arcLength} ${circumference}`}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>

          {/* Central Ghost Emblem & RPM Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            {/* Ghost Emblem - Exact header logo */}
            <div className="relative mb-3 group">
              <div className="w-14 h-14 rounded-full bg-gradient-to-b from-yellow-500/20 to-neutral-950 border border-yellow-500/50 flex items-center justify-center text-yellow-400 ghost-emblem-aura shadow-[0_0_20px_rgba(255,215,0,0.3)]">
                <img 
                  src="/ghost-logo.png" 
                  alt="Koenigsegg Ghost Emblem" 
                  className="h-9 w-auto filter drop-shadow-[0_0_12px_rgba(255,215,0,0.8)] transition-transform duration-300 group-hover:scale-110" 
                />
              </div>
            </div>

            {/* KOENIGSEGG Brand Title */}
            <h2 className="text-sm font-extralight tracking-[0.4em] uppercase text-neutral-300 gold-shimmer-title mb-1">
              KOENIGSEGG
            </h2>

            {/* RPM Counter */}
            <div className="flex items-baseline gap-1 font-mono">
              <span className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
                {currentRpm.toLocaleString()}
              </span>
              <span className="text-[10px] text-yellow-400 font-semibold tracking-wider uppercase">RPM</span>
            </div>

            {/* Progress Percentage */}
            <span className="text-xs font-mono text-neutral-400 tracking-widest mt-1">
              {progress}%
            </span>
          </div>
        </div>

        {/* Status Line */}
        <div className="mt-6 text-center max-w-sm px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-[11px] font-mono tracking-widest uppercase mb-3 shadow-[0_0_15px_rgba(255,215,0,0.15)]">
            <Sparkles size={12} className="animate-spin text-yellow-400" />
            <span>{getStatusText()}</span>
          </div>

          {/* Linear Progress Bar */}
          <div className="w-64 h-[3px] bg-neutral-800 rounded-full mx-auto overflow-hidden relative shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-300 transition-all duration-150 ease-out shadow-[0_0_12px_#ffd700]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-[10px] font-mono text-neutral-500 tracking-[0.25em] uppercase mt-3">
            ÄNGELHOLM • SWEDEN • GHOST SQUADRON
          </p>
        </div>
      </div>
    </div>
  );
}
