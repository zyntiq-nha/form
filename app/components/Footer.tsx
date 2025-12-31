'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fingerprint } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="py-12 px-6 border-t border-white/5 bg-black/20">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col items-center md:items-start">
                    <Image
                        src="/white.png"
                        alt="Zyntiq"
                        width={120}
                        height={40}
                        className="object-contain mb-4"
                    />
                    <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
                        Bridging the gap between academic learning and industry requirements.
                    </p>
                </div>

                <div className="flex gap-8 text-sm text-gray-400">
                    <Link href="/" className="hover:text-[var(--color-zyntiq-accent)] transition-colors">Home</Link>
                    <Link href="/enroll" className="hover:text-[var(--color-zyntiq-accent)] transition-colors">Enroll</Link>
                </div>

                <div className="flex items-center gap-4 text-gray-500 text-sm">
                    <span>© {new Date().getFullYear()} Zyntiq. All rights reserved.</span>
                    <Link href="/admin" title="Admin Access">
                        <Fingerprint size={14} className="opacity-10 hover:opacity-100 transition-opacity cursor-pointer" />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
