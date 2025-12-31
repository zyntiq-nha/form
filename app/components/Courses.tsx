'use client';

import { motion } from 'framer-motion';
import { COURSES } from '../data';
import { Sparkles } from 'lucide-react';

export default function Courses() {
    // Split courses into two rows for a more dynamic look
    const row1 = COURSES.slice(0, Math.ceil(COURSES.length / 2));
    const row2 = COURSES.slice(Math.ceil(COURSES.length / 2));

    return (
        <section className="py-24 bg-transparent overflow-hidden flex flex-col items-center">
            <div className="max-w-7xl mx-auto w-full px-6 mb-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4 text-[var(--color-zyntiq-accent)]">
                        <Sparkles size={16} />
                        <span className="text-sm font-medium">Industry Ready</span>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Professional <span className="text-[var(--color-zyntiq-accent)]">Course Catalog</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Explore our world-class courses scrolling right into your future.
                    </p>
                </motion.div>
            </div>

            {/* Marquee Row 1 (Left to Right) */}
            <div className="w-full relative flex overflow-hidden py-4">
                <motion.div
                    animate={{ x: [0, -1920] }} // Adjust distance based on content width
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 40,
                            ease: "linear",
                        },
                    }}
                    className="flex gap-4 whitespace-nowrap"
                >
                    {/* Render twice for seamless loop */}
                    {[...row1, ...row1, ...row1].map((course, idx) => (
                        <CourseCard key={`${course.id}-${idx}`} name={course.name} description={course.description} />
                    ))}
                </motion.div>
            </div>

            {/* Marquee Row 2 (Right to Left) */}
            <div className="w-full relative flex overflow-hidden py-4">
                <motion.div
                    animate={{ x: [-1920, 0] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 50,
                            ease: "linear",
                        },
                    }}
                    className="flex gap-4 whitespace-nowrap"
                >
                    {[...row2, ...row2, ...row2].map((course, idx) => (
                        <CourseCard key={`${course.id}-${idx}`} name={course.name} description={course.description} />
                    ))}
                </motion.div>
            </div>

            <div className="mt-12 text-gray-500 text-sm animate-pulse">
                Swipe or scroll to explore manually
            </div>
        </section>
    );
}

function CourseCard({ name, description }: { name: string; description: string }) {
    return (
        <div className="min-w-[300px] md:min-w-[350px] bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 p-6 rounded-2xl transition-all group flex flex-col cursor-pointer">
            <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[var(--color-zyntiq-accent)] transition-colors">
                {name}
            </h3>
            <p className="text-sm text-gray-500 group-hover:text-gray-400 leading-relaxed truncate">
                {description}
            </p>
        </div>
    );
}
