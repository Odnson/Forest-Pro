'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// About section - storymaps style with alternating left-right layout

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Parallax transforms
  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto space-y-48">
        
        {/* Section 1: ABOUT US - Title Kiri, Intro + Content Kanan */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - Title */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>
              ABOUT US
            </h2>
            <div className="mt-6 flex items-center gap-4">
              {/* Leaf-shaped container */}
              <div className="relative">
                <svg 
                  viewBox="0 0 120 100" 
                  className="w-28 md:w-36 h-auto"
                  style={{ filter: 'drop-shadow(0 4px 20px rgba(0,0,0,0.3))' }}
                >
                  {/* Leaf shape path */}
                  <defs>
                    <clipPath id="leafClip">
                      <path d="M60,5 C90,5 115,30 115,55 C115,80 90,95 60,95 C30,95 5,80 5,55 C5,30 30,5 60,5 Z M60,95 L60,75" />
                    </clipPath>
                  </defs>
                  {/* Background fill */}
                  <path 
                    d="M60,5 C90,5 115,30 115,55 C115,80 90,95 60,95 C30,95 5,80 5,55 C5,30 30,5 60,5 Z" 
                    fill="rgba(255,255,255,0.08)"
                    stroke="rgba(74,222,128,0.4)"
                    strokeWidth="1.5"
                  />
                  {/* Leaf vein/stem */}
                  <path 
                    d="M60,20 L60,85 M60,40 L40,30 M60,40 L80,30 M60,55 L35,45 M60,55 L85,45 M60,70 L45,62 M60,70 L75,62" 
                    stroke="rgba(74,222,128,0.2)"
                    strokeWidth="1"
                    fill="none"
                  />
                </svg>
                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl md:text-4xl font-bold text-primary">2+</span>
                  <p className="text-white/70 text-[10px] md:text-xs mt-0.5">Years Experience</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Intro + Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 text-white/85"
            style={{ textShadow: '0 2px 15px rgba(0,0,0,0.4)' }}
          >
            {/* Intro */}
            <p className="text-sm md:text-base leading-relaxed">
              <span className="font-semibold text-white">ForestPro</span> hadir sebagai mitra strategis untuk menjawab tantangan ini. Kami menyediakan solusi terintegrasi yang menghubungkan potensi kehutanan dengan pengelolaan yang optimal, sekaligus memastikan pemenuhan regulasi dan penerapan prinsip keberlanjutan dalam pengelolaan kawasan hutan melalui pendekatan yang holistik.
            </p>
            <p className="text-sm md:text-base text-white/80 leading-relaxed">
              Dengan menggabungkan kepatuhan regulasi dan inovasi berkelanjutan, kami berkomitmen untuk menyediakan solusi yang mendukung pertumbuhan industri kehutanan dan menciptakan masa depan yang lebih lestari bagi Indonesia.
            </p>
            
            {/* About Content */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-sm md:text-base leading-relaxed">
                <span className="font-semibold text-white">Forest Pro</span> hadir untuk menjadi pilihan utama bagi pemegang izin pengelolaan kawasan dan pemilik lahan (Forest and Other Land Uses) yang ingin mencapai keberlanjutan usaha sejalan dengan kebijakan nasional.
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Kami menawarkan solusi terdepan yang mendukung keberhasilan bagi pelaku usaha kehutanan dalam menjalankan kegiatan operasional secara legal, efisien, dan sesuai dengan standar lingkungan global.
              </p>
              <p className="text-sm md:text-base leading-relaxed">
                Dengan tim yang profesional, berpengalaman dan ahli di bidangnya, kami menyediakan pendekatan yang disesuaikan dengan kebutuhan spesifik klien, dari proses perencanaan hingga operasional. Kami percaya bahwa keberhasilan industri kehutanan Indonesia dapat dicapai melalui kemitraan strategis yang kuat, inovasi, dan komitmen terhadap kelestarian lingkungan.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Spacer before Vision Mission */}
        <div className="h-16 md:h-24" />

        {/* Section 2: VISION - Konten Kiri, Judul Kanan */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="md:order-1 order-2"
          >
            <p className="text-sm md:text-base text-white/85 leading-relaxed" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.4)' }}>
              Sebagai pionir penyedia layanan pengelolaan areal konsesi lahan di Indonesia dan berperan aktif dalam mendorong praktik pengelolaan hutan yang berkelanjutan dan bertanggung jawab secara global.
            </p>
          </motion.div>

          {/* Right - Title */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="md:order-2 order-1 md:text-right"
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>
              VISION
            </h2>
          </motion.div>
        </div>

        {/* Section 3: MISSION - Judul Kiri, Konten Kanan */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - Title */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>
              MISSION
            </h2>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div>
              <h4 className="text-base md:text-lg font-bold text-white mb-2" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
                Strategic Consulting
              </h4>
              <p className="text-sm text-white/80 leading-relaxed" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.4)' }}>
                Formulating and executing optimal solutions through in-depth analysis, data-driven recommendations, and decision-making guidance
              </p>
            </div>
            
            <div>
              <h4 className="text-base md:text-lg font-bold text-white mb-2" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
                End to End Project Implementation
              </h4>
              <p className="text-sm text-white/80 leading-relaxed" style={{ textShadow: '0 2px 15px rgba(0,0,0,0.4)' }}>
                Delivering solutions with precision, efficiency and quality to meet every client&apos;s needs
              </p>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
