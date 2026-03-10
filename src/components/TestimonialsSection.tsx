'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote } from 'lucide-react';

const testimonials = [
    { name: 'Rajesh Kumar', role: 'Founder, TechStar Solutions', initials: 'RK', color: '#c9a84c', stars: 5, text: 'Joining BNC was the single best business decision I made in 2024. Within 3 months, I received 12 high-quality referrals that converted to ₹8 lakhs in new business.' },
    { name: 'Priya Sharma', role: 'CEO, Bloom Interiors', initials: 'PS', color: '#3b82f6', stars: 5, text: "BNC gave me the confidence and connections to scale my interior design business. I've built lifelong professional friendships here." },
    { name: 'Suresh Reddy', role: 'MD, Reddy Constructions', initials: 'SR', color: '#10b981', stars: 5, text: 'My construction firm has gotten ₹25 lakhs worth of projects solely through BNC referrals this year. The quality of people in BNC is exceptional.' },
    { name: 'Anitha Varma', role: 'Owner, Spice Garden Restaurant', initials: 'AV', color: '#f59e0b', stars: 5, text: 'My restaurant catered to 3 corporate events through BNC connections. The ROI on my membership fee was over 40x in year one!' },
    { name: 'Venkat Rao', role: 'Partner, LegalEdge Advocates', initials: 'VR', color: '#8b5cf6', stars: 5, text: 'BNC gave me access to a trusted network of professionals who send me quality clients consistently. Best investment for any service professional.' },
    { name: 'Kavya Nair', role: 'Director, DigiGrow Agency', initials: 'KN', color: '#ec4899', stars: 5, text: "BNC is not just a networking club — it's a business family. The leadership programs have made me a better entrepreneur." },
];

export default function TestimonialsSection() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

    return (
        <section id="testimonials" className="relative py-28 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #111827 0%, #0a0f1e 100%)' }} />
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                        style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c' }}>
                        Member Stories
                    </div>
                    <h2 className="section-title mb-4">
                        What Our Members<br />
                        <span className="gold-text">Are Saying</span>
                    </h2>
                    <p className="section-subtitle max-w-xl text-center">
                        Real results, real relationships, real growth. Hear from BNC members across Vijayawada.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="relative glass rounded-2xl p-7 card-hover group overflow-hidden"
                            style={{ border: `1px solid ${t.color}22` }}
                        >
                            <Quote size={40} className="absolute top-4 right-4 opacity-10" style={{ color: t.color }} />

                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: t.stars }).map((_, j) => (
                                    <Star key={j} size={14} fill="#c9a84c" color="#c9a84c" />
                                ))}
                            </div>

                            <p className="text-slate-300 text-sm leading-relaxed mb-6 relative z-10">&ldquo;{t.text}&rdquo;</p>

                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-[#0a0f1e] font-bold text-sm flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                                    style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}aa)` }}
                                >
                                    {t.initials}
                                </div>
                                <div>
                                    <div className="font-semibold text-white text-sm">{t.name}</div>
                                    <div className="text-xs text-slate-500">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
