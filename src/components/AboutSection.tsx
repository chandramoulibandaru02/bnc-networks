'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Target, Handshake, TrendingUp, Award } from 'lucide-react';

const features = [
    { icon: Target, title: 'Purposeful Meetings', desc: 'Weekly structured meetings designed to generate real business opportunities.' },
    { icon: Handshake, title: 'Trusted Referrals', desc: 'Warm introductions within a trusted community that converts to real revenue.' },
    { icon: TrendingUp, title: 'Business Growth', desc: 'Members consistently report 30%+ growth in business within 6 months.' },
    { icon: Award, title: 'Leadership Development', desc: 'Develop your leadership skills through chapter roles and speaking opportunities.' },
];

export default function AboutSection() {
    const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

    return (
        <section id="about" className="relative py-28 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #111827 50%, #0a0f1e 100%)' }} />
            <div className="absolute right-0 top-0 w-96 h-96 opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
                            <div
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                                style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c' }}
                            >
                                About BNC
                            </div>

                            <h2 className="section-title mb-6">
                                The Premier Business<br />
                                <span className="gold-text">Network in Vijayawada</span>
                            </h2>

                            <p className="section-subtitle mb-6">
                                Business Network Club (BNC) was founded with a single mission — to create a thriving ecosystem where Vijayawada&apos;s entrepreneurs and professionals can connect, collaborate, and grow together.
                            </p>
                            <p className="text-slate-400 leading-relaxed mb-8">
                                We believe that your network is your net worth. Through weekly meetings, exclusive events, and a structured referral system, BNC members generate real, measurable business growth while building friendships that last a lifetime.
                            </p>

                            <div className="flex items-center gap-4">
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-[#0a0f1e] font-bold text-lg"
                                    style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c96b)' }}
                                >
                                    B
                                </div>
                                <div>
                                    <div className="font-semibold text-white">BNC Leadership Team</div>
                                    <div className="text-sm text-slate-400">Vijayawada Chapter</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {features.map((feat, i) => (
                            <motion.div
                                key={feat.title}
                                initial={{ opacity: 0, y: 30 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                                className="glass rounded-2xl p-6 card-hover"
                                style={{ border: '1px solid rgba(201,168,76,0.1)' }}
                            >
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: 'rgba(201,168,76,0.15)' }}>
                                    <feat.icon size={22} style={{ color: '#c9a84c' }} />
                                </div>
                                <h3 className="font-bold text-white mb-2">{feat.title}</h3>
                                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
