'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

// Video background - dual video with proper sync: pause inactive, play active at synced time

export function VideoBackground() {
  const forwardVideoRef = useRef<HTMLVideoElement>(null);
  const reverseVideoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [videoDuration, setVideoDuration] = useState(0);
  
  // Which video is currently active/visible
  const activeVideoRef = useRef<'forward' | 'reverse'>('forward');
  const [visibleVideo, setVisibleVideo] = useState<'forward' | 'reverse'>('forward');
  
  // Refs for scroll control
  const lastScrollY = useRef(0);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const loadedCount = useRef(0);

  const { scrollYProgress } = useScroll();
  
  // Smooth spring for visual transforms
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Transform values based on scroll
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.1, 1.2]);
  const videoOpacity = useTransform(smoothProgress, [0, 0.8, 1], [1, 0.9, 0.7]);
  
  // Gradient overlay opacity
  const gradientOpacity = useTransform(smoothProgress, [0, 0.5], [0.3, 0.5]);

  // Switch to forward video - smooth crossfade with pause/resume
  const switchToForward = useCallback(() => {
    const forward = forwardVideoRef.current;
    const reverse = reverseVideoRef.current;
    if (!forward || !reverse) return;
    if (activeVideoRef.current === 'forward') return;

    // Mark immediately
    activeVideoRef.current = 'forward';
    setVisibleVideo('forward');

    // Get duration
    const duration = forward.duration || reverse.duration || 10;
    
    // Sync time
    const reverseTime = reverse.currentTime;
    const forwardTime = duration - reverseTime;
    if (duration > 0) {
      forward.currentTime = Math.max(0, Math.min(duration - 0.01, forwardTime));
    }
    
    // Smooth crossfade: fade in forward, fade out reverse
    forward.style.opacity = '1';
    forward.style.zIndex = '2';
    reverse.style.opacity = '0';
    reverse.style.zIndex = '1';
    
    // Resume forward, pause reverse after transition
    forward.play().catch(() => {});
    setTimeout(() => {
      reverse.pause();
    }, 400);
  }, []);

  // Switch to reverse video - smooth crossfade with pause/resume
  const switchToReverse = useCallback(() => {
    const forward = forwardVideoRef.current;
    const reverse = reverseVideoRef.current;
    if (!forward || !reverse) return;
    if (activeVideoRef.current === 'reverse') return;

    // Mark immediately
    activeVideoRef.current = 'reverse';
    setVisibleVideo('reverse');

    // Get duration
    const duration = forward.duration || reverse.duration || 10;
    
    // Sync time
    const forwardTime = forward.currentTime;
    const reverseTime = duration - forwardTime;
    if (duration > 0) {
      reverse.currentTime = Math.max(0, Math.min(duration - 0.01, reverseTime));
    }
    
    // Smooth crossfade: fade in reverse, fade out forward
    reverse.style.opacity = '1';
    reverse.style.zIndex = '2';
    forward.style.opacity = '0';
    forward.style.zIndex = '1';
    
    // Resume reverse, pause forward after transition
    reverse.play().catch(() => {});
    setTimeout(() => {
      forward.pause();
    }, 400);
  }, []);

  // Handle scroll events
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - lastScrollY.current;
    lastScrollY.current = currentScrollY;
    
    // Clear previous timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    const scrollSpeed = Math.abs(scrollDelta);
    
    // Auto switch to forward when scroll reaches top
    if (currentScrollY <= 0 && activeVideoRef.current === 'reverse') {
      switchToForward();
      return;
    }
    
    if (scrollDelta > 0) {
      // Scrolling down - use forward video
      switchToForward();
      // Speed up the NEW active video after switch
      if (forwardVideoRef.current) {
        forwardVideoRef.current.playbackRate = Math.min(1 + scrollSpeed / 8, 3);
      }
    } else if (scrollDelta < 0) {
      // Scrolling up - use reverse video (which plays the reversed footage)
      switchToReverse();
      // Speed up the NEW active video after switch
      if (reverseVideoRef.current) {
        reverseVideoRef.current.playbackRate = Math.min(1 + scrollSpeed / 8, 3);
      }
    }

    // Return to normal speed after scroll stops
    scrollTimeoutRef.current = setTimeout(() => {
      if (forwardVideoRef.current) {
        forwardVideoRef.current.playbackRate = 1;
      }
      if (reverseVideoRef.current) {
        reverseVideoRef.current.playbackRate = 1;
      }
    }, 150);
  }, [switchToForward, switchToReverse]);

  // Setup scroll listener
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [handleScroll]);

  // Monitor reverse video - auto switch to forward when reaching end (which is start of original)
  useEffect(() => {
    const reverse = reverseVideoRef.current;
    if (!reverse) return;

    const handleTimeUpdate = () => {
      // When reverse video reaches near end (= original video start), switch to forward
      const duration = reverse.duration;
      if (duration && reverse.currentTime >= duration - 0.5 && activeVideoRef.current === 'reverse') {
        switchToForward();
      }
    };

    reverse.addEventListener('timeupdate', handleTimeUpdate);
    return () => {
      reverse.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [switchToForward]);

  // Safety: ensure active video is playing and visible
  useEffect(() => {
    const checkVideoState = () => {
      const forward = forwardVideoRef.current;
      const reverse = reverseVideoRef.current;
      if (!forward || !reverse || !isLoaded) return;

      // Only active video should be playing and visible
      if (activeVideoRef.current === 'forward') {
        if (forward.paused) {
          forward.play().catch(() => {});
        }
        if (forward.style.opacity !== '1') {
          forward.style.opacity = '1';
        }
        forward.style.zIndex = '2';
        reverse.style.zIndex = '1';
      } else {
        if (reverse.paused) {
          reverse.play().catch(() => {});
        }
        if (reverse.style.opacity !== '1') {
          reverse.style.opacity = '1';
        }
        reverse.style.zIndex = '2';
        forward.style.zIndex = '1';
      }
    };

    const interval = setInterval(checkVideoState, 500);
    return () => clearInterval(interval);
  }, [isLoaded]);

  // Handle video loaded
  const handleVideoLoaded = (type: 'forward' | 'reverse') => {
    loadedCount.current++;
    
    if (type === 'forward' && forwardVideoRef.current) {
      const duration = forwardVideoRef.current.duration;
      setVideoDuration(duration);
    }
    
    // Both videos auto-play, no need for manual preload
    
    if (loadedCount.current >= 2) {
      setIsLoaded(true);
    }
  };

  return (
    <div ref={containerRef} className="fixed inset-0 -z-10 overflow-hidden">
      {/* Loading placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gradient-to-b from-green-900 to-green-950 animate-pulse" />
      )}
      
      {/* Video container with scale */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 w-full h-full"
      >
        {/* Forward video - always visible, always playing */}
        <video
          ref={forwardVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={() => handleVideoLoaded('forward')}
          className="w-full h-full object-cover absolute inset-0"
          style={{ 
            opacity: 1,
            zIndex: 2,
            transition: 'opacity 400ms ease-in-out',
          }}
        >
          <source src="/Timeline 1.webm" type="video/webm" />
          <source src="/Timeline 1.mp4" type="video/mp4" />
        </video>

        {/* Reverse video */}
        <video
          ref={reverseVideoRef}
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={() => handleVideoLoaded('reverse')}
          className="w-full h-full object-cover absolute inset-0"
          style={{ 
            opacity: 0,
            zIndex: 1,
            transition: 'opacity 400ms ease-in-out',
          }}
        >
          <source src="/Timeline 1 - REVERSE.webm" type="video/webm" />
          <source src="/Timeline 1 - REVERSE.mp4" type="video/mp4" />
        </video>

        {/* Apply overall opacity from scroll */}
        <motion.div 
          className="absolute inset-0 bg-black pointer-events-none z-10"
          style={{ opacity: useTransform(videoOpacity, v => 1 - v) }}
        />
      </motion.div>

      {/* Subtle gradient overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"
        style={{ opacity: gradientOpacity }}
      />
    </div>
  );
}

// Hero content with scroll animations
export function HeroVideoContent() {
  const { scrollYProgress } = useScroll();
  
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  // Content animations
  const contentY = useTransform(smoothProgress, [0, 0.3], ['0%', '-50%']);
  const contentOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const contentScale = useTransform(smoothProgress, [0, 0.2], [1, 0.9]);

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Main content */}
      <motion.div 
        className="flex flex-col items-center justify-center w-full min-h-screen px-4"
        style={{ 
          y: contentY,
          opacity: contentOpacity,
          scale: contentScale
        }}
      >
        <div className="text-center space-y-6 z-10">
          {/* Badge */}
          <motion.div 
            className="inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="text-sm font-semibold text-primary bg-white/95 px-5 py-2 rounded-full shadow-lg backdrop-blur-sm hidden">
              Sustainable Forest Management
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1 
            className="text-6xl md:text-8xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            style={{
              textShadow: '0 4px 30px rgba(0,0,0,0.5)'
            }}
          >
            ForestPro
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{
              textShadow: '0 2px 20px rgba(0,0,0,0.4)'
            }}
          >
            Towards Greener Future
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex gap-4 justify-center pt-6 hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <motion.button 
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              Get Started
            </motion.button>
            <motion.button 
              className="px-8 py-3 bg-white/20 text-white rounded-lg font-semibold backdrop-blur-md border border-white/30"
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.3)' }}
              whileTap={{ scale: 0.98 }}
            >
              Learn More
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <motion.div 
          className="text-white/80"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <svg
            className="w-8 h-8"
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
        </motion.div>
      </motion.div>
    </section>
  );
}

// Scroll progress indicator
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-red-900 z-50 origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
