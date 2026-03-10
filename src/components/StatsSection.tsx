'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const stats = [
    { value: 500, suffix: '+', label: 'Active Members' },
    { value: 200, prefix: '₹', suffix: 'Cr+', label: 'Referrals Generated' },
    { value: 6, suffix: '+', label: 'Years of Excellence' },
    { value: 50, suffix: '+', label: 'Events Per Year' },
];

export default function StatsSection() {
    const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

    return (
        <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #0a0f1e, #0d1525, #0a0f1e)' }} />
            <div className="absolute inset-0 opacity-30" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.05), transparent)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-5xl font-black mb-2 gold-text">
                                {inView ? (
                                    <>{stat.prefix}<CountUp end={stat.value} duration={2.5} separator="," />{stat.suffix}</>
                                ) : (
                                    `${stat.prefix || ''}0${stat.suffix}`
                                )}
                            </div>
                            <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
