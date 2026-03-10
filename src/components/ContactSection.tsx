'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { MapPin, Phone, Globe, Mail, Send, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        business: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section id="contact" className="relative py-28 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #111827 100%)' }} />
            <div className="absolute left-0 bottom-0 w-96 h-96 opacity-10 blur-3xl"
                style={{ background: 'radial-gradient(circle, #10b981, transparent)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                        style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', color: '#34d399' }}>
                        Get In Touch
                    </div>
                    <h2 className="section-title mb-4">
                        Connect With<br />
                        <span className="gold-text">Business Network Club</span>
                    </h2>
                    <p className="section-subtitle max-w-xl mx-auto">
                        Ready to join? Have questions? Our team is here to help you start your BNC journey.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left: Info + Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        {/* Contact cards */}
                        <div className="space-y-4 mb-8">
                            {[
                                { icon: MapPin, label: 'Address', value: 'Krishna Rao Street, Suryaraopeta, Vijayawada, Andhra Pradesh – 520002', color: '#c9a84c' },
                                { icon: Phone, label: 'Phone', value: '+91 99994 94333', color: '#3b82f6', link: 'tel:+919999494333' },
                                { icon: Globe, label: 'Website', value: 'www.bnc.business', color: '#10b981', link: 'https://www.bnc.business' },
                                { icon: Mail, label: 'Email', value: 'info@bnc.business', color: '#f59e0b', link: 'mailto:info@bnc.business' },
                            ].map((item) => (
                                <div key={item.label} className="glass rounded-xl p-4 flex items-start gap-4"
                                    style={{ border: `1px solid ${item.color}22` }}>
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                        style={{ background: `${item.color}20` }}>
                                        <item.icon size={18} style={{ color: item.color }} />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-500 mb-0.5">{item.label}</div>
                                        {item.link ? (
                                            <a href={item.link} className="text-white hover:text-yellow-300 transition-colors font-medium text-sm">{item.value}</a>
                                        ) : (
                                            <div className="text-white font-medium text-sm">{item.value}</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Map embed */}
                        <div className="rounded-2xl overflow-hidden" style={{ height: '300px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.4384566718!2d80.6176!3d16.5062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35eff9b60bef05%3A0x9b8f16aff88e51f5!2sSuryaraopet%2C%20Vijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1678900000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="BNC Location Map"
                            />
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="glass rounded-2xl p-8" style={{ border: '1px solid rgba(201,168,76,0.15)' }}>
                            {!submitted ? (
                                <>
                                    <h3 className="text-2xl font-bold text-white mb-2">Enquire About Membership</h3>
                                    <p className="text-slate-400 text-sm mb-6">Fill in your details and we&apos;ll get back to you within 24 hours.</p>

                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs text-slate-400 mb-1.5">Full Name *</label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={formData.name}
                                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                    placeholder="Your full name"
                                                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none transition-all duration-200"
                                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs text-slate-400 mb-1.5">Email Address *</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                                    placeholder="your@email.com"
                                                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none transition-all duration-200"
                                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                                                />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs text-slate-400 mb-1.5">Phone Number *</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    value={formData.phone}
                                                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                                    placeholder="+91 XXXXX XXXXX"
                                                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none transition-all duration-200"
                                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs text-slate-400 mb-1.5">Business Name</label>
                                                <input
                                                    type="text"
                                                    value={formData.business}
                                                    onChange={e => setFormData({ ...formData, business: e.target.value })}
                                                    placeholder="Your company name"
                                                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none transition-all duration-200"
                                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs text-slate-400 mb-1.5">Message</label>
                                            <textarea
                                                rows={4}
                                                value={formData.message}
                                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                                placeholder="Tell us about your business and what you're looking for..."
                                                className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none transition-all duration-200 resize-none"
                                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                                            />
                                        </div>
                                        <button type="submit" className="btn-primary w-full justify-center text-base">
                                            <Send size={16} />
                                            Send Enquiry
                                        </button>
                                    </form>

                                    {/* Google Form link */}
                                    <p className="text-center text-slate-500 text-xs mt-4">
                                        Or{' '}
                                        <a
                                            href="https://docs.google.com/forms/d/e/1FAIpQLSd_example/viewform"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-yellow-400 transition-colors underline"
                                            style={{ color: '#c9a84c' }}
                                        >
                                            fill out our Google Form
                                        </a>
                                        {' '}for membership application
                                    </p>
                                </>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <CheckCircle2 size={64} className="mb-4" style={{ color: '#10b981' }} />
                                    <h3 className="text-2xl font-bold text-white mb-3">Enquiry Sent!</h3>
                                    <p className="text-slate-400 max-w-xs">
                                        Thank you! Our team will reach out to you within 24 hours. Welcome to the BNC family!
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
