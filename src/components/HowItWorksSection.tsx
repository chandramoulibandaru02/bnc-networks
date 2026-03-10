'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { UserPlus, CalendarCheck, Network, TrendingUp } from 'lucide-react';

const steps = [
    { step: '01', icon: UserPlus, title: 'Join', description: 'Apply for membership and get onboarded into your local BNC chapter. Meet your chapter members.', color: '#c9a84c' },
    { step: '02', icon: CalendarCheck, title: 'Attend', description: 'Participate in weekly chapter meetings and exclusive networking events across Vijayawada.', color: '#3b82f6' },
    { step: '03', icon: Network, title: 'Connect', description: 'Build deep, trusted relationships. Exchange referrals. Open doors for each other.', color: '#10b981' },
    { step: '04', icon: TrendingUp, title: 'Grow', description: 'Watch your business grow through consistent referrals, collaborations, and new partnerships.', color: '#f59e0b' },
];

export default function HowItWorksSection() {
    const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

    return (
        <section id="how-it-works" className="relative py-28 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0d1525 0%, #111827 100%)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="flex flex-col items-center text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                        style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', color: '#60a5fa' }}>
                        How It Works
                    </div>
                    <h2 className="section-title mb-4">
                        Your Journey from<br />
                        <span className="gold-text">Stranger to Success</span>
                    </h2>
                    <p className="section-subtitle max-w-xl text-center">
                        Four simple steps to transform your business network into your biggest growth engine.
                    </p>
                </motion.div>

                <div className="relative">
                    <div
                        className="hidden md:block absolute h-0.5 z-0"
                        style={{ top: '64px', left: '12.5%', right: '12.5%', background: 'linear-gradient(90deg, #c9a84c, #3b82f6, #10b981, #f59e0b)' }}
                    />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.step}
                                initial={{ opacity: 0, y: 50 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.7, delay: i * 0.15 }}
                                className="relative flex flex-col items-center text-center group z-10"
                            >
                                <div className="relative mb-6" style={{ width: '128px', height: '128px' }}>
                                    <div
                                        className="absolute inset-0 rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-500"
                                        style={{ border: `2px solid ${step.color}`, animation: i % 2 === 0 ? 'spin 10s linear infinite' : 'spin 10s linear infinite reverse' }}
                                    />
                                    <div
                                        className="absolute inset-4 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                                        style={{ background: `${step.color}20`, border: `1px solid ${step.color}40` }}
                                    >
                                        <step.icon size={32} style={{ color: step.color }} />
                                    </div>
                                    <div
                                        className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black z-20"
                                        style={{ background: step.color, color: '#0a0f1e' }}
                                    >
                                        {i + 1}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black mb-3" style={{ color: step.color }}>{step.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed max-w-[200px]">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="flex justify-center mt-16"
                >
                    <a href="#contact" className="btn-primary text-base">
                        Start Your Journey Today
                    </a>
                </motion.div>
            </div>

            <style jsx>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
        </section>
    );
}
