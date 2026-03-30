'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import * as d3 from 'd3';
import { feature } from 'topojson-client';

// Titik-titik lokasi pada peta Indonesia sesuai koordinat user (dalam lon/lat)
// Size dikecilkan ~40% agar sesuai dengan peta
const mapPointsGeo = [
  // Sumatera
  { id: 1, lon: 96.9, lat: 4.2, size: 10, color: '#4DD0E1', delay: 0 },
  { id: 2, lon: 100.7, lat: 1.8, size: 6, color: '#8BC34A', delay: 0.2 },
  { id: 3, lon: 99.4, lat: 0.5, size: 16, color: '#CDDC39', delay: 0.4 },
  { id: 4, lon: 103.4, lat: -0.08, size: 16, color: '#4CAF50', delay: 0.6 },
  { id: 5, lon: 102.4, lat: 0.6, size: 11, color: '#FF9800', delay: 0.8 },
  { id: 6, lon: 103.3, lat: -4.4, size: 20, color: '#FF9800', delay: 1.0 },
  
  // Kalimantan
  { id: 8, lon: 116.4, lat: 2.2, size: 24, color: '#FFEB3B', delay: 0.3 },
  { id: 9, lon: 117.1, lat: -0.1, size: 14, color: '#3F51B5', delay: 0.5 },
  { id: 30, lon: 117.8, lat: 1.1, size: 14, color: '#4CAF50', delay: 0.5 },
  { id: 10, lon: 113.9, lat: -1.2, size: 16, color: '#FFEB3B', delay: 0.7 },
  { id: 11, lon: 112.5, lat: -1.2, size: 14, color: '#FF9800', delay: 0.9 },
  
  // Sulawesi
  { id: 12, lon: 122.4, lat: -2.1, size: 38, color: '#FFEB3B', delay: 0.4 },
  
  // Papua & Maluku
  { id: 16, lon: 128.8, lat: -0.1, size: 10, color: '#4DD0E1', delay: 0.5 },
  { id: 17, lon: 136, lat: -2.3, size: 26, color: '#4CAF50', delay: 0.7 },
  { id: 31, lon: 136.7, lat: -2.6, size: 14, color: '#8BC34A', delay: 0.3 },

  
  // Jawa
  { id: 21, lon: 106.4, lat: -6.2, size: 4, color: '#3F51B5', delay: 1.0 },
  { id: 22, lon: 108, lat: -7.4, size: 10, color: '#FF9800', delay: 1.1 },
  { id: 23, lon: 109.9, lat: -7.3, size: 3, color: '#4CAF50', delay: 1.2 },
  { id: 24, lon: 111.3, lat: -7.2, size: 9, color: '#4DD0E1', delay: 1.3 },
  { id: 25, lon: 114.2, lat: -8.5, size: 13, color: '#FFEB3B', delay: 1.3 },
  
  // Papua Timur
  { id: 26, lon: 138.0, lat: -2.8, size: 17, color: '#c7f4fa', delay: 0.3 },
  { id: 27, lon: 138.9, lat: -7.0, size: 20, color: '#FF9800', delay: 0.5 },
  { id: 28, lon: 139.2, lat: -6.8, size: 12, color: '#8BC34A', delay: 0.5 },
  { id: 29, lon: 136.2, lat: -4.5, size: 6, color: '#8BC34A', delay: 0.7 },
];

// Animasi berkedip untuk titik
const pulseAnimation = {
  scale: [1, 1.2, 1],
  opacity: [0.5, 0.7, 0.5],
};

// Interpolate projection untuk transisi globe ke flat map
function interpolateProjection(raw0: any, raw1: any) {
  const mutate: any = d3.geoProjectionMutator((t: number) => (x: number, y: number) => {
    const [x0, y0] = raw0(x, y);
    const [x1, y1] = raw1(x, y);
    return [x0 + t * (x1 - x0), y0 + t * (y1 - y0)];
  });
  let t = 0;
  return Object.assign((mutate as any)(t), {
    alpha(_: number) {
      return arguments.length ? (mutate as any)((t = +_)) : t;
    },
  });
}

// Globe Map Component dengan D3
function GlobeMap({ isInView }: { isInView: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [worldData, setWorldData] = useState<any[]>([]);
  const [progress, setProgress] = useState(0);
  const [rotation, setRotation] = useState([-118, 2]); // Center on Indonesia
  const animationRef = useRef<number | null>(null);
  const hasAnimated = useRef(false);

  const width = 800;
  const height = 500;

  // Load world data
  useEffect(() => {
    const loadWorldData = async () => {
      try {
        const response = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
        const world: any = await response.json();
        const countries = (feature(world, world.objects.countries) as any).features;
        setWorldData(countries);
      } catch (error) {
        console.error('Error loading world data:', error);
      }
    };
    loadWorldData();
  }, []);

  // Animate when in view - Phase 1: Globe to flat, Phase 2: Zoom to Indonesia
  useEffect(() => {
    if (isInView && !hasAnimated.current && worldData.length > 0) {
      hasAnimated.current = true;
      
      // Delay before starting animation
      setTimeout(() => {
        // Phase 1: Globe to flat map (0-100%)
        const phase1Duration = 3500;
        const phase1Start = Date.now();
        
        const animatePhase1 = () => {
          const elapsed = Date.now() - phase1Start;
          const t = Math.min(elapsed / phase1Duration, 1);
          const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
          
          setProgress(eased * 100);
          
          if (t < 1) {
            animationRef.current = requestAnimationFrame(animatePhase1);
          } else {
            // Phase 2: Zoom to Indonesia (100-150%)
            const phase2Duration = 1500;
            const phase2Start = Date.now();
            
            const animatePhase2 = () => {
              const elapsed2 = Date.now() - phase2Start;
              const t2 = Math.min(elapsed2 / phase2Duration, 1);
              const eased2 = t2 < 0.5 ? 2 * t2 * t2 : -1 + (4 - 2 * t2) * t2;
              
              setProgress(100 + eased2 * 50); // 100 to 150
              
              if (t2 < 1) {
                animationRef.current = requestAnimationFrame(animatePhase2);
              } else {
                // Phase 3: Show points (150-180%)
                const phase3Duration = 800;
                const phase3Start = Date.now();
                
                const animatePhase3 = () => {
                  const elapsed3 = Date.now() - phase3Start;
                  const t3 = Math.min(elapsed3 / phase3Duration, 1);
                  
                  setProgress(150 + t3 * 30); // 150 to 180
                  
                  if (t3 < 1) {
                    animationRef.current = requestAnimationFrame(animatePhase3);
                  }
                };
                
                setTimeout(animatePhase3, 200);
              }
            };
            
            // Small delay before zoom
            setTimeout(animatePhase2, 300);
          }
        };
        
        animatePhase1();
      }, 500);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInView, worldData]);

  // Reset animation when out of view
  useEffect(() => {
    if (!isInView) {
      hasAnimated.current = false;
      setProgress(0);
    }
  }, [isInView]);

  // Render map
  useEffect(() => {
    if (!svgRef.current || worldData.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const t = progress / 100;
    const alpha = Math.pow(t, 0.5);

    // Phase 1: Globe to flat (0-100%)
    // Phase 2: Zoom to Indonesia (100-150%, capped at 1)
    const zoomProgress = Math.min(1, Math.max(0, (progress - 100) / 50)); // 0-1, capped at 1
    
    // Scale: starts at 280 (globe), goes to 180 (flat world), then zooms to 700 (Indonesia close-up)
    const baseScale = d3.scaleLinear().domain([0, 1]).range([280, 180]);
    const zoomScale = d3.scaleLinear().domain([0, 1]).range([180, 900]);
    const currentScale = progress <= 100 ? baseScale(alpha) : zoomScale(zoomProgress);
    
    // Center: starts at center, then moves to show Indonesia better (capped when zoom done)
    const centerX = width / 2 - (zoomProgress * 30); // Shift left to center Indonesia
    const centerY = height / 2 + (zoomProgress * 30); // Shift down for Indonesia

    const projection = interpolateProjection(d3.geoOrthographicRaw, d3.geoEquirectangularRaw)
      .scale(currentScale)
      .translate([centerX, centerY])
      .rotate([rotation[0] - (zoomProgress * 0), rotation[1]])
      .precision(0.1);

    projection.alpha(alpha);

    const path = d3.geoPath(projection);

    // Graticule - WHITE color
    try {
      const graticule = d3.geoGraticule();
      const graticulePath = path(graticule());
      if (graticulePath) {
        svg.append('path')
          .datum(graticule())
          .attr('d', graticulePath)
          .attr('fill', 'none')
          .attr('stroke', 'rgba(255, 255, 255, 0.3)')
          .attr('stroke-width', 0.5)
          .attr('opacity', 0.4);
      }
    } catch (error) {}

    // Countries - WHITE color
    svg.selectAll('.country')
      .data(worldData)
      .enter()
      .append('path')
      .attr('class', 'country')
      .attr('d', (d: any) => {
        try {
          const pathString = path(d);
          if (!pathString || pathString.includes('NaN')) return '';
          return pathString;
        } catch {
          return '';
        }
      })
      .attr('fill', 'none')
      .attr('stroke', 'rgba(255, 255, 255, 0.8)')
      .attr('stroke-width', 1)
      .attr('opacity', 0.9);

    // Sphere outline - WHITE color
    try {
      const sphereOutline = path({ type: 'Sphere' } as any);
      if (sphereOutline) {
        svg.append('path')
          .datum({ type: 'Sphere' })
          .attr('d', sphereOutline)
          .attr('fill', 'none')
          .attr('stroke', 'rgba(255, 255, 255, 0.9)')
          .attr('stroke-width', 2)
          .attr('opacity', 1);
      }
    } catch (error) {}

    // Project points onto map - show AFTER zoom is complete (progress > 150)
    if (progress > 150) {
      // Calculate point opacity based on progress after zoom
      const pointFadeIn = Math.min((progress - 150) / 30, 1); // Fade in from 150 to 180
      
      // Add filter for glow effect
      const defs = svg.append('defs');
      const filter = defs.append('filter')
        .attr('id', 'glow')
        .attr('x', '-50%')
        .attr('y', '-50%')
        .attr('width', '200%')
        .attr('height', '200%');
      filter.append('feGaussianBlur')
        .attr('stdDeviation', '1')
        .attr('result', 'coloredBlur');
      const feMerge = filter.append('feMerge');
      feMerge.append('feMergeNode').attr('in', 'coloredBlur');
      feMerge.append('feMergeNode').attr('in', 'SourceGraphic');
      
      mapPointsGeo.forEach((point) => {
        const projected = projection([point.lon, point.lat]);
        if (projected && !isNaN(projected[0]) && !isNaN(projected[1])) {
          const scaledSize = (point.size / 2) * (1 + zoomProgress * 1.2);
          
          // Single point with glow filter and pulse animation
          svg.append('circle')
            .attr('cx', projected[0])
            .attr('cy', projected[1])
            .attr('r', scaledSize)
            .attr('fill', point.color)
            .attr('opacity', pointFadeIn)
            .attr('filter', 'url(#glow)')
            .attr('class', 'pulse-point')
            .style('animation-delay', `${point.delay}s`);
        }
      });
    }

  }, [worldData, progress, rotation]);

  return (
    <>
      <style>{`
        .pulse-point {
          animation: pulsePoint 2s ease-in-out infinite;
        }
        @keyframes pulsePoint {
          0%, 100% { 
            opacity: 0.5;
          }
          20% { 
            opacity: 0.5;
          }
        }
      `}</style>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full"
      />
    </>
  );
}

export function ScopeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(mapRef, { once: false, amount: 0.3 });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-6" style={{ textShadow: '0 4px 30px rgba(0,0,0,0.5)' }}>
            Scope of Works
          </h2>
        </motion.div>

        {/* Globe Map */}
        <motion.div 
          ref={mapRef}
          className="relative w-full max-w-4xl mx-auto"
          style={{ y: y1 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-full" style={{ aspectRatio: '800/500' }}>
            <GlobeMap isInView={isInView} />
          </div>
        </motion.div>

        {/* Legends */}
        <motion.div 
          className="mt-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            {[
              { color: '#FF9800', label: 'Pendampingan Persetujuan Kawasan Hutan' },
              { color: '#FFEB3B', label: 'Kegiatan Survey Kehutanan, Penataan Kawasan' },
              { color: '#4CAF50', label: 'Forest Climate Action Plan' },
              { color: '#3F51B5', label: 'Penyusunan Dokumen Lingkungan Hidup dan Kehutanan' },
              { color: '#4DD0E1', label: 'Reklamasi Laut' },
              { color: '#CDDC39', label: 'Pendampingan Perizinan Berusaha Pemanfaatan Hutan' },
              { color: '#8BC34A', label: 'Rehabilitasi Lahan Daerah Aliran Sungai' },
              { color: '#68b381', label: 'Pemetaan Lahan Dan Analisis Spasial' },
              { color: '#4aff4a', label: 'Agribisnis' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-xs text-white/80">{item.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats - hidden by user */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {[
            { value: '5+', label: 'Regions' },
            { value: '50+', label: 'Projects' },
            { value: '100K+', label: 'Hectares' },
            { value: '2+', label: 'Years' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl font-bold text-white mb-2" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
                {stat.value}
              </div>
              <div className="text-sm text-white/60 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Keep old export for backward compatibility
export const DataWidgets = ScopeSection;
