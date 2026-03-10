'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Users, CalendarDays, ChevronDown } from 'lucide-react';

export default function HeroSection() {
    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 animated-gradient" />

            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'linear-gradient(rgba(201,168,76,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.2) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

            {/* Glowing orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
                style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl"
                style={{ background: 'radial-gradient(circle, #c9a84c, #3b82f6, transparent)' }} />

            {/* Main content — fully centered at all screen sizes */}
            <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 pt-28 pb-16 flex flex-col items-center text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm"
                    style={{ border: '1px solid rgba(201,168,76,0.3)' }}
                >
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                    <span style={{ color: '#c9a84c' }}>Now Accepting New Members — Vijayawada Chapter</span>
                </motion.div>

                {/* Main Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="section-title mb-6 leading-tight w-full"
                >
                    Build Powerful Business
                    <br />
                    <span className="gold-text">Relationships That Last</span>
                    <br />
                    a Lifetime
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="section-subtitle max-w-2xl mb-10"
                >
                    Business Network Club connects entrepreneurs, professionals, and leaders
                    to create lasting partnerships, generate referrals, and unlock exponential growth together.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
                >
                    <a href="#contact" className="btn-primary text-base w-full sm:w-auto justify-center">
                        <Users size={18} />
                        Join the Network
                    </a>
                    <a href="#events" className="btn-secondary text-base w-full sm:w-auto justify-center">
                        <CalendarDays size={18} />
                        Explore Events
                        <ArrowRight size={16} />
                    </a>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                    className="mt-20 grid grid-cols-3 gap-6 w-full max-w-xl mx-auto"
                >
                    {[
                        { value: '500+', label: 'Active Members' },
                        { value: '₹2Cr+', label: 'Referrals Generated' },
                        { value: '50+', label: 'Events Per Year' },
                    ].map((stat, i) => (
                        <div key={i} className="flex flex-col items-center text-center">
                            <div className="text-2xl sm:text-3xl font-black mb-1 gold-text">{stat.value}</div>
                            <div className="text-xs sm:text-sm text-slate-400">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>

                {/* Scroll indicator */}
                <motion.button
                    onClick={scrollToAbout}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 10, 0] }}
                    transition={{ opacity: { delay: 1.5, duration: 0.5 }, y: { duration: 2, repeat: Infinity } }}
                    className="mt-16 flex flex-col items-center justify-center gap-2 text-slate-500 hover:text-slate-300 transition-colors"
                    style={{ width: 'fit-content', margin: '4rem auto 0' }}
                >
                    <span className="text-xs tracking-widest uppercase">Scroll to Explore</span>
                    <ChevronDown size={20} />
                </motion.button>
            </div>
        </section>
    );
}
