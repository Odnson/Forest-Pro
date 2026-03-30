'use client';

import { useEffect, useRef, useCallback } from 'react';
import { createForestScene, ForestSceneControls } from '@/lib/three-utils';

// Interactive 3D forest scene with Three.js - Fixed background with scroll-based camera

export function Forest3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controlsRef = useRef<ForestSceneControls | null>(null);

  // Handle scroll to update camera position
  const handleScroll = useCallback(() => {
    if (!controlsRef.current) return;
    
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollProgress = window.scrollY / scrollHeight;
    
    controlsRef.current.setScrollProgress(scrollProgress);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    controlsRef.current = createForestScene(canvasRef.current);

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', handleScroll);
      controlsRef.current?.cleanup();
    };
  }, [handleScroll]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
      style={{ pointerEvents: 'none' }}
    />
  );
}

// Hero content overlay (first section)
export function HeroContent() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center">
      {/* Content overlay */}
      <div className="flex flex-col items-center justify-center bg-gradient-to-b from-black/40 via-black/20 to-transparent w-full min-h-screen px-4">
        <div className="text-center space-y-6 z-10">
          <div className="inline-block">
            <div className="text-base font-semibold text-primary bg-white/90 px-4 py-1 rounded-full hidden">
              Sustainable Forest Management
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight drop-shadow-lg">
            ForestPro
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto drop-shadow-md hidden">
            Advanced technology for responsible forest stewardship and environmental sustainability
          </p>
          <div className="flex gap-4 justify-center pt-4 hidden">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg">
              Get Started
            </button>
            <button className="px-8 py-3 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition-colors backdrop-blur-sm border border-white/30">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="animate-bounce text-white/80 drop-shadow-lg">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
