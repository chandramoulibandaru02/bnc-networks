'use client';

import { Globe, Phone, MapPin, Mail, Linkedin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative py-16 overflow-hidden" style={{ background: '#060c1a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                                style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c96b)' }}>
                                <span className="text-base font-black text-[#0a0f1e]">BNC</span>
                            </div>
                            <div>
                                <div className="font-bold text-white">Business Network Club</div>
                                <div className="text-xs text-slate-500">Vijayawada Chapter</div>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
                            Connecting Businesses. Creating Opportunities. BNC is Vijayawada&apos;s most vibrant
                            professional networking community.
                        </p>
                        <div className="flex gap-3">
                            {[
                                { Icon: Linkedin, href: '#' },
                                { Icon: Instagram, href: '#' },
                                { Icon: Facebook, href: '#' },
                                { Icon: Twitter, href: '#' },
                            ].map(({ Icon, href }, i) => (
                                <a key={i} href={href}
                                    className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200 hover:scale-110"
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm">Quick Links</h4>
                        <ul className="space-y-2">
                            {['Home', 'About BNC', 'Upcoming Events', 'Membership', 'Gallery', 'Testimonials', 'Contact'].map(link => (
                                <li key={link}>
                                    <a href={`#${link.toLowerCase().replace(/ /g, '-')}`}
                                        className="text-slate-400 hover:text-yellow-400 transition-colors text-sm">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-white mb-4 text-sm">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-slate-400 text-sm">
                                <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#c9a84c' }} />
                                <span>Krishna Rao Street, Suryaraopeta, Vijayawada, AP 520002</span>
                            </li>
                            <li>
                                <a href="tel:+919999494333" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
                                    <Phone size={14} style={{ color: '#c9a84c' }} />
                                    +91 99994 94333
                                </a>
                            </li>
                            <li>
                                <a href="mailto:info@bnc.business" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
                                    <Mail size={14} style={{ color: '#c9a84c' }} />
                                    info@bnc.business
                                </a>
                            </li>
                            <li>
                                <a href="https://www.bnc.business" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
                                    <Globe size={14} style={{ color: '#c9a84c' }} />
                                    www.bnc.business
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <span>© 2026 Business Network Club (BNC). All rights reserved.</span>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
