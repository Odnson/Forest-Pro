'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Shield, Users, Zap, Award, Sprout, Leaf, CheckCircle } from 'lucide-react';

// Corporate Values - circular animation with ForestPro in center

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(circleRef, { once: false, amount: 0.3 });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // 7 Corporate Values
  const values = [
    { title: 'Responsible', titleId: 'Bertanggung Jawab', icon: CheckCircle, color: '#ffffff' },
    { title: 'Teamwork', titleId: 'Kerja Sama', icon: Users, color: '#ffffff' },
    { title: 'Integrity', titleId: 'Integritas', icon: Shield, color: '#ffffff' },
    { title: 'Action', titleId: 'Tindakan', icon: Zap, color: '#ffffff' },
    { title: 'Excellence', titleId: 'Keunggulan', icon: Award, color: '#ffffff' },
    { title: 'Nurture', titleId: 'Menumbuh Kembangkan', icon: Sprout, color: '#ffffff' },
    { title: 'Sustainable', titleId: 'Berkelanjutan', icon: Leaf, color: '#ffffff' },
  ];

  // SVG path for circular line animation
  const circleRadius = 135;
  const circumference = 2 * Math.PI * circleRadius;

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>
            Corporate Values
          </h2>
        </motion.div>

        {/* Circular Values Layout */}
        <div 
          ref={circleRef}
          className="relative w-full max-w-xl mx-auto"
          style={{ aspectRatio: '1/1' }}
        >
          {/* Animated Circle Line */}
          <svg 
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 400 400"
          >
            {/* Background circle (faint) */}
            <circle
              cx="200"
              cy="200"
              r={circleRadius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            
            {/* Animated circle that draws itself from top */}
            <motion.circle
              cx="200"
              cy="200"
              r={circleRadius}
              fill="none"
              stroke="rgb(255, 255, 255)"
              strokeWidth="1"
              strokeLinecap="round"
              style={{ 
                strokeDasharray: circumference,
                transformOrigin: '200px 200px',
                rotate: -90
              }}
              initial={{ strokeDashoffset: circumference }}
              animate={isInView ? { strokeDashoffset: 0 } : { strokeDashoffset: circumference }}
              transition={{ 
                duration: 2.5,
                ease: "easeInOut"
              }}
            />

            {/* Small dots on circle at value positions - 7 values */}
            {values.map((value, index) => {
              const angle = (index * (360 / 7)) - 90; // 7 positions starting from top
              const radian = (angle * Math.PI) / 180;
              const dotRadius = 135; // Match the circle radius
              const x = 200 + dotRadius * Math.cos(radian);
              const y = 200 + dotRadius * Math.sin(radian);
              
              return (
                <motion.circle
                  key={`dot-${index}`}
                  cx={x}
                  cy={y}
                  r="5"
                  fill={value.color}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ 
                    duration: 0.4,
                    delay: 0.3 + index * 0.25,
                    type: "spring",
                    stiffness: 200
                  }}
                  style={{ filter: `drop-shadow(0 0 6px ${value.color})` }}
                />
              );
            })}
          </svg>

          {/* Center - ForestPro Logo */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              src="/FP-WEB.png" 
              alt="ForestPro" 
              className="w-24 h-24 md:w-32 md:h-32 object-contain"
            />
          </motion.div>

          {/* Values positioned around the circle - 7 values */}
          {values.map((value, index) => {
            const Icon = value.icon;
            // Calculate position for 7 values around circle - adjusted for better centering
            const angle = (index * (360 / 7)) - 90; // Start from top
            const radian = (angle * Math.PI) / 180;
            const radius = 50; // percentage from center (reduced for better fit)
            const x = 41.5 + radius * Math.cos(radian);
            const y = 45 + radius * Math.sin(radian);
            
            return (
              <motion.div
                key={value.title}
                className="absolute flex flex-col items-center justify-center text-center"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '100px'
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ 
                  duration: 0.5,
                  delay: 0.5 + index * 0.25,
                  ease: "backOut"
                }}
              >
                {/* Icon container */}
                <motion.div
                  className="w-11 h-11 md:w-14 md:h-14 rounded-full flex items-center justify-center mb-2 mx-auto"
                  style={{ 
                    backgroundColor: `${value.color}15`,
                    border: `2px solid ${value.color}`,
                    boxShadow: `0 0 15px ${value.color}30`
                  }}
                  initial={{ rotate: -180, scale: 0 }}
                  animate={isInView ? { rotate: 0, scale: 1 } : { rotate: -180, scale: 0 }}
                  transition={{ 
                    duration: 0.5,
                    delay: 0.6 + index * 0.25,
                    type: "spring",
                    stiffness: 150
                  }}
                >
                  <Icon className="w-5 h-5 md:w-6 md:h-6" style={{ color: value.color }} />
                </motion.div>
                
                <h4 className="text-[11px] md:text-sm font-bold text-white leading-tight text-center" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.5)' }}>
                  {value.title}
                </h4>
                <p className="text-[9px] md:text-xs text-white/60 leading-tight text-center" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.3)' }}>
                  {value.titleId}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
