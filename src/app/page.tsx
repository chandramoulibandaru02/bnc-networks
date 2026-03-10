'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';

const LandingPage = dynamic(() => import('@/components/LandingPage'), { ssr: false });

import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import BenefitsSection from '@/components/BenefitsSection';
import StatsSection from '@/components/StatsSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import EventsSection from '@/components/EventsSection';
import GallerySection from '@/components/GallerySection';
import CTASection from '@/components/CTASection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import MarqueeSection from '@/components/MarqueeSection';

export default function Home() {
  const [showLanding, setShowLanding] = useState(true);
  const [showMain, setShowMain] = useState(false);

  const handleStart = () => {
    setShowLanding(false);
    setTimeout(() => setShowMain(true), 400);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showLanding) handleStart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showLanding]);

  return (
    <main>
      <AnimatePresence>
        {showLanding && <LandingPage onStart={handleStart} />}
      </AnimatePresence>

      <AnimatePresence>
        {showMain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Navbar />
            <HeroSection />
            <MarqueeSection />
            <StatsSection />
            <AboutSection />
            <BenefitsSection />
            <HowItWorksSection />
            <EventsSection />
            <TestimonialsSection />
            <GallerySection />
            <CTASection />
            <ContactSection />
            <Footer />
            <WhatsAppButton />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
