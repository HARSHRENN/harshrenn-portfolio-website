import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setSubmitted(false), 5000);
        }, 1500);
    };

    const contactInfo = [
        { label: 'Email', value: 'harshren111@gmail.com', },
        { label: 'Phone', value: '7031531999', },
        { label: 'LinkedIn', value: 'linkedin.com/in/harshrennn', link: 'https://linkedin.com/in/harshrennn' },
        { label: 'GitHub', value: 'github.com/HARSHRENN', link: 'https://github.com/HARSHRENN' },
        { label: 'Location', value: 'Mumbai, India', link: '#' },
    ];

    return (
        <div id="contact" className="relative min-h-screen bg-black py-24 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px]" />
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                {/* Left Side: Text & Info */}
                <div className="flex flex-col justify-center">
                    <motion.h2
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-8xl font-black font-['Syncopate'] uppercase tracking-tighter mb-8 overflow-hidden"
                    >
                        <motion.span
                            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                            style={{ backgroundSize: "200% auto" }}
                            className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-white block"
                        >
                            Get in
                        </motion.span>
                        <span className="text-white [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] text-transparent">Touch</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-400 max-w-md mb-12 font-['Plus_Jakarta_Sans'] leading-relaxed"
                    >
                    </motion.p>

                    <div className="space-y-6">
                        {contactInfo.map((info, index) => (
                            <motion.a
                                key={info.label}
                                href={info.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                className="group flex flex-col"
                            >
                                <span className="text-xs uppercase tracking-widest text-gray-500 mb-1 font-bold">{info.label}</span>
                                <span className="text-xl md:text-2xl text-white group-hover:text-gray-400 transition-colors font-medium">
                                    {info.value}
                                </span>
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Right Side: Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="backdrop-blur-3xl bg-white/[0.02] border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl"
                >
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Full Name</label>
                            <input
                                required
                                type="text"
                                placeholder=""
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all font-['Plus_Jakarta_Sans']"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Email Address</label>
                            <input
                                required
                                type="email"
                                placeholder=""
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all font-['Plus_Jakarta_Sans']"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold ml-1">Message</label>
                            <textarea
                                required
                                rows="4"
                                placeholder=""
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all font-['Plus_Jakarta_Sans'] resize-none"
                            />
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            disabled={isSubmitting || submitted}
                            className={`w-full py-5 rounded-xl font-black text-lg uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)] relative overflow-hidden ${submitted ? 'bg-green-500 text-white' : 'bg-white text-black hover:bg-gray-200'}`}
                        >
                            <AnimatePresence mode="wait">
                                {isSubmitting ? (
                                    <motion.div
                                        key="sending"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex items-center justify-center gap-3"
                                    >
                                        <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                                        <span>Sending...</span>
                                    </motion.div>
                                ) : submitted ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>Message Sent!</span>
                                    </motion.div>
                                ) : (
                                    <motion.span
                                        key="default"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        Send Message
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.button>
                    </form>
                </motion.div>
            </div>

            {/* Social Bar (Bottom) */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
                className="mt-24 pt-12 border-t border-white/5 w-full flex flex-col md:flex-row justify-between items-center gap-6"
            >
                <p className="text-gray-500 font-medium">© 2026 Harshren Bachhav. All rights reserved.</p>

            </motion.div>
        </div>
    );
};

export default ContactPage;
