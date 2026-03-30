// import { Header } from '@/components/header';
import { VideoBackground, HeroVideoContent, ScrollProgressBar } from '@/components/hero-video-scene';
import { AboutSection } from '@/components/about-section';
import { ScopeSection } from '@/components/data-widgets';
import { FeaturesSection } from '@/components/features-section';
import { ContactSection } from '@/components/contact-section';
import { ParallaxSection } from '@/components/parallax-section';

export default function Home() {
  return (
    <>
      {/* Scroll progress indicator */}
      <ScrollProgressBar />
      
      {/* Fixed video background with scroll effects */}
      <VideoBackground />
      
      {/* <Header /> */}
      <main className="w-full relative">
        {/* Hero section with video background */}
        <HeroVideoContent />
        
        {/* About section - camera starts rising */}
        <ParallaxSection id="about" delay={0}>
          <AboutSection />
        </ParallaxSection>
        
        {/* Scope section - camera at top-down view (replaces static images) */}
        <ParallaxSection id="impact" delay={0.1}>
          <ScopeSection />
        </ParallaxSection>
        
        {/* Values section - continues top-down view */}
        <ParallaxSection id="values" delay={0.2}>
          <FeaturesSection />
        </ParallaxSection>
        
        {/* Contact section - no parallax, has own background */}
        <ContactSection />
      </main>
    </>
  );
}
