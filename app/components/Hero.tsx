
'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[var(--background)] px-6 pt-32 md:pt-20">
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#1a0b1e]/20 blur-[120px] rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-black/40 blur-[100px] rounded-full" />
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10 w-full">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-white tracking-tight">
                        Master <span className="text-[var(--color-zyntiq-accent)] bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-zyntiq-accent)] to-purple-400">Industry-Ready</span> Skills with Zyntiq
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-lg leading-relaxed">
                        Learn practical, job-oriented courses designed for real-world success. Start your journey today.
                    </p>

                    <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
                        <Link
                            href="/enroll"
                            className="group w-fit px-8 py-4 bg-gradient-to-r from-purple-600 to-[var(--color-zyntiq-accent)] text-white rounded-full font-semibold text-lg hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all flex items-center gap-2"
                        >
                            Get Now
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>


                </motion.div>

                {/* Right Side Visual/Animation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex items-center justify-center mt-10 md:mt-0"
                >
                    <div className="relative w-full aspect-square max-w-lg mx-auto">
                        {/* Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#d946ef] to-purple-600 opacity-20 blur-[40px] md:blur-[80px] rounded-full" />

                        {/* Main Illustration */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="relative z-10 w-full h-full will-change-transform" /* Optimize */
                        >
                            <Image
                                src="/isometric-online-education-illustration.png"
                                alt="Online Education Illustration"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />
                        </motion.div>

                        {/* Floating Element 1 - Rocket Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0], x: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                            className="absolute top-[10%] right-[10%] z-20"
                        >
                            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-xl">
                                <span className="text-3xl">🚀</span>
                            </div>
                        </motion.div>

                        {/* Floating Element 2 - Glass Card */}
                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
                            className="absolute bottom-[20%] left-[0%] z-20 w-48"
                        >
                            <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-xl">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                                        <BadgeCheck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="h-2 w-20 bg-white/20 rounded"></div>
                                        <div className="h-2 w-12 bg-white/10 rounded mt-1"></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
