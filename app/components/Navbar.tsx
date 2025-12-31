
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Navbar() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute top-0 left-0 w-full z-50 border-b border-white/5 bg-white/0 backdrop-blur-[2px]"
        >
            <div className="max-w-6xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <Image
                        src="/white.png"
                        alt="Zyntiq"
                        width={140}
                        height={45}
                        className="object-contain"
                        priority
                    />
                </Link>

                {/* Optional: Add minimal links here later if needed */}
            </div>
        </motion.nav>
    );
}
