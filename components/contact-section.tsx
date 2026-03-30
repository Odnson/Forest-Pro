'use client';

import { useRef, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, MapPin, Mail, Instagram, Linkedin } from 'lucide-react';

// Contact & Footer section - Enhanced forest theme design

// Leaf SVG component
const LeafIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
    <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z"/>
  </svg>
);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.2 });

  const contactInfo = [
    { icon: Phone, label: '+62 821-1474-9400', href: 'tel:+6282114749400' },
    { icon: MapPin, label: 'Jakarta - Indonesia', href: null },
    { icon: Mail, label: 'contact@forestpro.id', href: 'mailto:contact@forestpro.id' },
    { icon: Instagram, label: '@forestpro.id', href: 'https://instagram.com/forestpro.id' },
    { icon: Linkedin, label: 'ForestPro Indonesia', href: 'https://www.linkedin.com/in/forestpro-indonesia/' },
  ];

  // Generate falling leaves - reduced count for performance
  const leaves = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      id: i,
      left: 10 + (i * 16), // Evenly distributed
      delay: i * 1.5,
      duration: 12 + (i % 3) * 2,
      size: 14 + (i % 2) * 6,
    }));
  }, []);

  return (
    <motion.section 
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-4 py-16 overflow-hidden"
      style={{
        background: 'linear-gradient(to top, #020403, #07110c)',
      }}
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Falling Leaves Animation - CSS only for better performance */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {leaves.map((leaf) => (
          <div
            key={leaf.id}
            className="absolute animate-fall"
            style={{
              left: `${leaf.left}%`,
              animationDelay: `${leaf.delay}s`,
              animationDuration: `${leaf.duration}s`,
            }}
          >
            <LeafIcon 
              className="text-green-600/15"
              style={{ 
                width: leaf.size, 
                height: leaf.size,
              }} 
            />
          </div>
        ))}
      </div>

      {/* Forest Silhouette - Bottom Layer */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none">
        <svg 
          viewBox="0 0 1440 200" 
          className="absolute bottom-0 w-full h-full"
          preserveAspectRatio="xMidYMax slice"
          style={{ opacity: 0.15, filter: 'blur(1px)' }}
        >
          {/* Pine trees silhouette */}
          <path 
            d="M0,200 L0,120 L30,120 L45,60 L60,120 L75,80 L90,120 L105,40 L120,120 L150,120 L165,70 L180,120 L195,90 L210,120 L225,50 L240,120 L270,120 L285,80 L300,120 L315,60 L330,120 L345,100 L360,120 L390,120 L405,55 L420,120 L435,85 L450,120 L465,45 L480,120 L510,120 L525,75 L540,120 L555,95 L570,120 L585,35 L600,120 L630,120 L645,65 L660,120 L675,88 L690,120 L705,52 L720,120 L750,120 L765,78 L780,120 L795,58 L810,120 L825,92 L840,120 L870,120 L885,48 L900,120 L915,82 L930,120 L945,62 L960,120 L990,120 L1005,72 L1020,120 L1035,55 L1050,120 L1065,88 L1080,120 L1110,120 L1125,42 L1140,120 L1155,78 L1170,120 L1185,95 L1200,120 L1230,120 L1245,58 L1260,120 L1275,85 L1290,120 L1305,48 L1320,120 L1350,120 L1365,72 L1380,120 L1395,62 L1410,120 L1425,90 L1440,120 L1440,200 Z" 
            fill="#0a1f0f"
          />
          {/* Second layer - taller trees */}
          <path 
            d="M0,200 L0,140 L40,140 L55,100 L70,140 L100,140 L120,70 L140,140 L170,140 L190,90 L210,140 L240,140 L260,60 L280,140 L310,140 L330,85 L350,140 L380,140 L400,55 L420,140 L450,140 L470,95 L490,140 L520,140 L540,50 L560,140 L590,140 L610,80 L630,140 L660,140 L680,65 L700,140 L730,140 L750,45 L770,140 L800,140 L820,88 L840,140 L870,140 L890,58 L910,140 L940,140 L960,75 L980,140 L1010,140 L1030,52 L1050,140 L1080,140 L1100,92 L1120,140 L1150,140 L1170,48 L1190,140 L1220,140 L1240,82 L1260,140 L1290,140 L1310,62 L1330,140 L1360,140 L1380,78 L1400,140 L1440,140 L1440,200 Z" 
            fill="#061208"
            style={{ opacity: 0.7 }}
          />
        </svg>
        {/* Fade gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, #07110c, transparent 30%)',
          }}
        />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center w-full max-w-md relative z-10">
        {/* Title */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Contact Us
          </h2>
          <p className="text-white/70 text-base md:text-lg">
            Get in touch with our team
          </p>
        </motion.div>

        {/* Contact Info Vertical - Enhanced Cards */}
        <div className="flex flex-col gap-4 w-full mb-12">
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            const content = (
              <div
                key={item.label}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-200 ${item.href ? 'hover:-translate-y-1 hover:bg-white/[0.06]' : ''}`}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(34,139,34,0.2)',
                }}
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(74,222,128,0.1)',
                    border: '1px solid rgba(74,222,128,0.2)',
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: '#4ade80' }} />
                </div>
                <span className="text-white/90 text-sm md:text-base">{item.label}</span>
              </div>
            );

            return item.href ? (
              <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="cursor-pointer">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>
      </div>

      {/* Stylish Divider */}
      <div 
        className="w-full max-w-4xl h-px mb-6"
        style={{
          background: 'linear-gradient(to right, transparent, #1f3d2b, transparent)',
        }}
      />

      {/* Footer - Bottom */}
      <motion.div 
        className="w-full max-w-4xl relative z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <img src="/FP-WEB.png" alt="ForestPro" className="w-28 h-28 object-contain" />
          </motion.div>

          {/* Copyright */}
          <motion.p 
            className="text-white/50 text-sm text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            © {new Date().getFullYear()} ForestPro Indonesia. All rights reserved.
          </motion.p>

          {/* Social Links with Glow Effect */}
          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <a 
              href="https://instagram.com/forestpro.id" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/50 hover:text-[#4ade80] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/forestpro-indonesia/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white/50 hover:text-[#4ade80] transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
