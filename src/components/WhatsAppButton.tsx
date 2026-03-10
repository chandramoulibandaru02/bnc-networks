'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
    return (
        <motion.a
            href="https://wa.me/919999494333?text=Hi%20BNC!%20I'm%20interested%20in%20joining%20the%20Business%20Network%20Club."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-2xl group overflow-hidden"
            style={{ background: '#25d366' }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 3, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <div className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ background: '#25d366', animationDuration: '2s' }} />
            <MessageCircle size={22} className="text-white relative z-10 flex-shrink-0" />
            <span className="text-white text-sm font-semibold relative z-10 hidden sm:block">Chat with Us</span>
        </motion.a>
    );
}
