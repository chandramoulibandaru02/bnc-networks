'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Events', href: '#events' },
    { name: 'Membership', href: '#benefits' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(true);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const toggleTheme = () => {
        setDarkMode(!darkMode);
        document.documentElement.setAttribute('data-theme', darkMode ? 'light' : 'dark');
    };

    const handleNavClick = (href: string) => {
        setMenuOpen(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3 backdrop-blur-xl border-b' : 'py-5'}`}
                style={{
                    background: scrolled ? 'rgba(10, 15, 30, 0.9)' : 'transparent',
                    borderColor: scrolled ? 'rgba(255,255,255,0.08)' : 'transparent',
                }}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                    <a href="#home" onClick={() => handleNavClick('#home')} className="flex items-center gap-3 group">
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105"
                            style={{ background: 'linear-gradient(135deg, #c9a84c, #f0c96b)', boxShadow: '0 0 20px rgba(201,168,76,0.3)' }}
                        >
                            <span className="text-sm font-black text-[#0a0f1e]">BNC</span>
                        </div>
                        <div className="hidden sm:block">
                            <div className="font-bold text-sm leading-none" style={{ color: '#c9a84c' }}>Business Network</div>
                            <div className="text-xs text-slate-400">Club</div>
                        </div>
                    </a>

                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => handleNavClick(link.href)}
                                className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-lg transition-all duration-200 hover:bg-white/5"
                            >
                                {link.name}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full text-slate-400 hover:text-white transition-colors hover:bg-white/10"
                        >
                            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <button onClick={() => handleNavClick('#contact')} className="hidden sm:flex btn-primary py-2 px-5 text-sm">
                            Join Now
                        </button>
                        <button className="lg:hidden p-2 text-slate-300" onClick={() => setMenuOpen(!menuOpen)}>
                            {menuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-0 left-0 right-0 z-40 pt-20 pb-8 px-6"
                        style={{ background: 'rgba(10,15,30,0.97)', backdropFilter: 'blur(20px)' }}
                    >
                        {navLinks.map((link, i) => (
                            <motion.button
                                key={link.name}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => handleNavClick(link.href)}
                                className="block w-full text-left py-4 text-lg font-medium text-slate-300 hover:text-white border-b border-white/5 transition-colors"
                            >
                                {link.name}
                            </motion.button>
                        ))}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            onClick={() => handleNavClick('#contact')}
                            className="btn-primary mt-6 w-full justify-center"
                        >
                            Join Now
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
