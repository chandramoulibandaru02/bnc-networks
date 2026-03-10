'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Repeat2, Users2, Mic2, HeartHandshake, Lightbulb } from 'lucide-react';

function TrendingUpIcon({ size = 22, color }: { size?: number; color?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color || 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
        </svg>
    );
}

const benefits = [
    { icon: Repeat2, title: 'Business Referrals', description: 'Receive high-quality, warm referrals from trusted fellow members every week that convert to real revenue.', color: '#c9a84c', bg: 'rgba(201,168,76,0.1)' },
    { icon: TrendingUpIcon, title: 'Professional Growth', description: 'Level up your skills with workshops, mentoring, and exposure to diverse business perspectives.', color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
    { icon: Users2, title: 'Networking Events', description: 'Attend exclusive networking events with top entrepreneurs, investors, and industry leaders.', color: '#10b981', bg: 'rgba(16,185,129,0.1)' },
    { icon: Mic2, title: 'Leadership Development', description: 'Take on chapter leadership roles, speak at events, and build a powerful personal brand.', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
    { icon: HeartHandshake, title: 'Community Support', description: "Be part of a tight-knit community that genuinely invests in each other's success.", color: '#ec4899', bg: 'rgba(236,72,153,0.1)' },
    { icon: Lightbulb, title: 'Knowledge Sharing', description: 'Access exclusive business insights, market intelligence, and expert knowledge from peers.', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)' },
];

export default function BenefitsSection() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

    return (
        <section id="benefits" className="relative py-28 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0d1525 100%)' }} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-5 blur-3xl"
                style={{ background: 'conic-gradient(#c9a84c, #3b82f6, #10b981, #c9a84c)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                        style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c' }}>
                        Why Join BNC
                    </div>
                    <h2 className="section-title mb-4">
                        Everything You Need to<br />
                        <span className="gold-text">Scale Your Business</span>
                    </h2>
                    <p className="section-subtitle max-w-2xl text-center">
                        BNC members gain access to a powerful suite of benefits designed to accelerate growth, build authority, and generate consistent referrals.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit, i) => (
                        <motion.div
                            key={benefit.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="relative group glass rounded-2xl p-8 card-hover overflow-hidden"
                            style={{ border: `1px solid ${benefit.color}22` }}
                        >
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                                style={{ background: `radial-gradient(circle at 30% 30%, ${benefit.bg}, transparent 70%)` }} />

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                                    style={{ background: benefit.bg, color: benefit.color }}>
                                    <benefit.icon size={26} color={benefit.color} />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                                <p className="text-slate-400 leading-relaxed text-sm">{benefit.description}</p>
                            </div>

                            <div className="absolute top-0 right-0 w-20 h-20 opacity-10"
                                style={{ background: `radial-gradient(circle at top right, ${benefit.color}, transparent)` }} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
