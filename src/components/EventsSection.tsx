'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';

const events = [
    {
        title: 'Grand Networking Mixer',
        date: 'March 22, 2026',
        time: '6:00 PM – 9:00 PM',
        venue: 'Hotel Novotel, Vijayawada',
        attendees: '120+',
        category: 'Networking',
        color: '#c9a84c',
        featured: true,
        desc: 'Our flagship monthly mixer bringing together top entrepreneurs and business leaders from across Andhra Pradesh.',
    },
    {
        title: 'Startup Pitch Night',
        date: 'April 5, 2026',
        time: '5:00 PM – 8:00 PM',
        venue: 'Krishna Convention Centre',
        attendees: '80+',
        category: 'Pitch',
        color: '#3b82f6',
        featured: false,
        desc: 'Pitch your startup to a panel of experienced investors and business mentors. Win funding opportunities.',
    },
    {
        title: 'Business Summit 2026',
        date: 'April 20, 2026',
        time: '9:00 AM – 6:00 PM',
        venue: 'HITEX, Vijayawada',
        attendees: '500+',
        category: 'Summit',
        color: '#10b981',
        featured: false,
        desc: 'Annual mega event with keynotes, panel discussions, and networking sessions with industry titans.',
    },
    {
        title: 'Leadership Masterclass',
        date: 'May 10, 2026',
        time: '10:00 AM – 2:00 PM',
        venue: 'BNC Chapter House',
        attendees: '40+',
        category: 'Workshop',
        color: '#f59e0b',
        featured: false,
        desc: 'Intensive leadership training by renowned business coach. Limited seats — members only.',
    },
    {
        title: 'Women in Business Breakfast',
        date: 'May 25, 2026',
        time: '8:00 AM – 10:30 AM',
        venue: 'The Golkonda Hotel',
        attendees: '60+',
        category: 'Exclusive',
        color: '#ec4899',
        featured: false,
        desc: 'Celebrating and connecting the powerful women entrepreneurs of Vijayawada.',
    },
    {
        title: 'Annual Awards Gala',
        date: 'June 15, 2026',
        time: '7:00 PM – 11:00 PM',
        venue: 'Fortune Murali Park',
        attendees: '200+',
        category: 'Awards',
        color: '#8b5cf6',
        featured: false,
        desc: 'Celebrate the year\'s most impactful BNC members with awards, dinner, and entertainment.',
    },
];

export default function EventsSection() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

    return (
        <section id="events" className="relative py-28 overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #0a0f1e 0%, #0d1525 100%)' }} />
            <div className="absolute right-0 bottom-0 w-96 h-96 opacity-10 blur-3xl"
                style={{ background: 'radial-gradient(circle, #3b82f6, transparent)' }} />

            <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                        style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', color: '#60a5fa' }}>
                        Upcoming Events
                    </div>
                    <h2 className="section-title mb-4">
                        Don&apos;t Miss Our<br />
                        <span className="gold-text">Next Event</span>
                    </h2>
                    <p className="section-subtitle max-w-xl mx-auto">
                        From weekly chapter meetings to annual summits — BNC keeps you connected year-round.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {events.map((event, i) => (
                        <motion.div
                            key={event.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className={`relative glass rounded-2xl overflow-hidden card-hover group ${event.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
                            style={{ border: `1px solid ${event.color}22` }}
                        >
                            {/* Top accent */}
                            <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${event.color}, ${event.color}44)` }} />

                            {/* Featured badge */}
                            {event.featured && (
                                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold"
                                    style={{ background: 'rgba(201,168,76,0.2)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.4)' }}>
                                    Featured
                                </div>
                            )}

                            <div className="p-6">
                                {/* Category */}
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                                    style={{ background: `${event.color}20`, color: event.color }}>
                                    {event.category}
                                </span>

                                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">{event.title}</h3>
                                <p className="text-slate-400 text-sm mb-5 leading-relaxed">{event.desc}</p>

                                <div className="space-y-2 mb-5">
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <Calendar size={14} style={{ color: event.color }} />
                                        <span>{event.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <Clock size={14} style={{ color: event.color }} />
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <MapPin size={14} style={{ color: event.color }} />
                                        <span>{event.venue}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                                        <Users size={14} style={{ color: event.color }} />
                                        <span>{event.attendees} expected attendees</span>
                                    </div>
                                </div>

                                <button className="flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:gap-3"
                                    style={{ color: event.color }}>
                                    Register Now <ArrowRight size={14} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
