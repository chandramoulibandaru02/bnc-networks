'use client';

import { motion } from 'framer-motion';

const items = [
    '🤝 Trusted Referrals',
    '📈 Business Growth',
    '🌐 Global Network',
    '🏆 Award Winning Club',
    '💼 500+ Members',
    '📅 Weekly Meetings',
    '🚀 Startup Support',
    '🎯 Targeted Leads',
    '🧠 Expert Mentors',
    '🎉 Exclusive Events',
    '💰 Revenue Growth',
    '🤝 Trusted Referrals',
    '📈 Business Growth',
    '🌐 Global Network',
    '🏆 Award Winning Club',
    '💼 500+ Members',
    '📅 Weekly Meetings',
    '🚀 Startup Support',
    '🎯 Targeted Leads',
    '🧠 Expert Mentors',
    '🎉 Exclusive Events',
    '💰 Revenue Growth',
];

export default function MarqueeSection() {
    return (
        <section className="relative py-8 overflow-hidden" style={{ background: 'linear-gradient(90deg, #0a0f1e, #111827, #0a0f1e)', borderTop: '1px solid rgba(201,168,76,0.15)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
            <div
                className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(90deg, #0a0f1e, transparent)' }}
            />
            <div
                className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(270deg, #0a0f1e, transparent)' }}
            />

            <motion.div
                className="flex gap-12 whitespace-nowrap"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
                {items.map((item, i) => (
                    <span
                        key={i}
                        className="text-sm font-semibold tracking-widest uppercase flex-shrink-0"
                        style={{ color: i % 3 === 0 ? '#c9a84c' : i % 3 === 1 ? '#60a5fa' : '#94a3b8' }}
                    >
                        {item}
                        <span className="ml-12 text-slate-700">◆</span>
                    </span>
                ))}
            </motion.div>
        </section>
    );
}
