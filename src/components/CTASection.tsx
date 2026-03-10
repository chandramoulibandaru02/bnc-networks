'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Users, ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection() {
    const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

    return (
        <section className="relative py-32 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #111827 0%, #0a0f1e 100%)' }} />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[600px] h-[400px] rounded-full blur-3xl opacity-20"
                    style={{ background: 'radial-gradient(ellipse, #c9a84c, #3b82f6, transparent)' }} />
            </div>
            <div className="absolute inset-0 opacity-5"
                style={{ backgroundImage: 'linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

            <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <Sparkles size={20} style={{ color: '#c9a84c' }} />
                        <span className="text-sm font-medium tracking-widest uppercase" style={{ color: '#c9a84c' }}>
                            Limited Memberships Available
                        </span>
                        <Sparkles size={20} style={{ color: '#c9a84c' }} />
                    </div>

                    <h2 className="section-title mb-6">
                        Ready to Transform<br />
                        <span className="gold-text">Your Business?</span>
                    </h2>

                    <p className="section-subtitle max-w-2xl mx-auto mb-10">
                        Join hundreds of Vijayawada&apos;s most ambitious entrepreneurs in the most powerful business network in Andhra Pradesh. Your next big client is already a member.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                        <a href="#contact" className="btn-primary text-lg px-8 py-4">
                            <Users size={20} />
                            Become a Member Today
                            <ArrowRight size={18} />
                        </a>
                        <a href="https://wa.me/919999494333" target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg px-8 py-4">
                            Chat on WhatsApp
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-400" />No long-term commitment required</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-400" />ROI guaranteed or we help you grow</span>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-green-400" />Join 500+ active members</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
