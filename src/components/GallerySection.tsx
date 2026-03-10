'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';

const galleryItems = [
    { label: 'Annual Summit 2025', category: 'Summit', gradient: 'linear-gradient(135deg, #1a2a4a, #2d4a7a)' },
    { label: 'Networking Mixer', category: 'Networking', gradient: 'linear-gradient(135deg, #1a3a2a, #2d6a4a)' },
    { label: 'Leadership Workshop', category: 'Workshop', gradient: 'linear-gradient(135deg, #3a1a2a, #7a2d4a)' },
    { label: 'Awards Night 2025', category: 'Awards', gradient: 'linear-gradient(135deg, #2a1a3a, #5a2d7a)' },
    { label: 'Business Expo', category: 'Expo', gradient: 'linear-gradient(135deg, #3a2a1a, #7a5a2d)' },
    { label: 'Startup Pitch Night', category: 'Pitch', gradient: 'linear-gradient(135deg, #1a1a3a, #2d2d7a)' },
    { label: 'Women in Business', category: 'Exclusive', gradient: 'linear-gradient(135deg, #3a1a3a, #7a2d7a)' },
    { label: 'Chapter Meeting', category: 'Meeting', gradient: 'linear-gradient(135deg, #1a3a3a, #2d7a7a)' },
    { label: 'Charity Gala 2025', category: 'Gala', gradient: 'linear-gradient(135deg, #2a3a1a, #4a7a2d)' },
];

export default function GallerySection() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <section id="gallery" className="relative py-28 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0d1525 0%, #111827 100%)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="flex flex-col items-center text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                        style={{ background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)', color: '#a78bfa' }}>
                        Event Gallery
                    </div>
                    <h2 className="section-title mb-4">
                        Moments That Define<br />
                        <span className="gold-text">Our Community</span>
                    </h2>
                    <p className="section-subtitle max-w-xl text-center">
                        A glimpse into the vibrant events, celebrations, and connections that make BNC extraordinary.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {galleryItems.map((item, i) => (
                        <motion.div
                            key={item.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: i * 0.07 }}
                            className={`relative overflow-hidden rounded-2xl cursor-pointer ${i === 0 || i === 5 ? 'row-span-2' : ''}`}
                            style={{ minHeight: i === 0 || i === 5 ? '320px' : '160px' }}
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                        >
                            <div
                                className="absolute inset-0 transition-transform duration-700"
                                style={{ background: item.gradient, transform: hovered === i ? 'scale(1.1)' : 'scale(1)' }}
                            />
                            <div
                                className="absolute inset-0 opacity-20"
                                style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-white/10 font-black text-6xl">BNC</div>
                            </div>
                            <div
                                className={`absolute inset-0 flex items-end p-4 transition-all duration-300 ${hovered === i ? 'opacity-100' : 'opacity-0'}`}
                                style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}
                            >
                                <div>
                                    <div className="text-white font-bold text-sm">{item.label}</div>
                                    <div className="text-xs mt-0.5" style={{ color: '#c9a84c' }}>{item.category}</div>
                                </div>
                            </div>
                            {(i === 0 || i === 5) && (
                                <div className="absolute bottom-0 left-0 right-0 p-4" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
                                    <div className="text-white font-semibold text-sm">{item.label}</div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
