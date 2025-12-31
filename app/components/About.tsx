
'use client';

import { motion } from 'framer-motion';

export default function About() {
    const stats = [
        { label: 'Students Trained', value: '5,000+' },
        { label: 'Courses Available', value: '20+' },
        { label: 'Certificates Issued', value: '4,500+' }
    ];

    return (
        <section className="py-20 bg-transparent px-6 relative">
            {/* Decorative */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-900/10 blur-[80px] rounded-full pointer-events-none" />

            <div className="max-w-4xl mx-auto text-center space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">About Zyntiq</h2>
                    <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
                        Zyntiq is committed to bridging the gap between academic learning and industry requirements.
                        Our mission is to empower students with practical, job-ready skills through expertly designed courses and certifications.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="glass-panel p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-colors"
                        >
                            <h3 className="text-4xl font-bold text-[var(--color-zyntiq-accent)] mb-2">{stat.value}</h3>
                            <p className="text-gray-400">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
