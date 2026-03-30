'use client';

import { useRef, ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSectionProps {
  children: ReactNode;
  id?: string;
  delay?: number;
  className?: string;
}

export function ParallaxSection({ 
  children, 
  id, 
  delay = 0,
  className = '' 
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Smooth parallax effect
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section 
      ref={sectionRef} 
      id={id}
      className={`relative py-8 ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ 
          duration: 1, 
          delay: delay,
          ease: [0.22, 1, 0.36, 1]
        }}
        style={{ y }}
      >
        {children}
      </motion.div>
    </section>
  );
}
