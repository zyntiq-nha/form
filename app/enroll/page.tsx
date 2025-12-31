
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import EnrollmentForm from '../components/EnrollmentForm';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Footer from '../components/Footer';

function EnrollContent() {
    const searchParams = useSearchParams();
    const planId = searchParams.get('plan');
    return <EnrollmentForm selectedPlanId={planId} />;
}

export default function EnrollPage() {
    return (
        <div className="min-h-screen bg-[var(--background)]">
            {/* Header */}
            <div className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/40 backdrop-blur-md">
                <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="pt-2">
                        <Image
                            src="/white.png"
                            alt="Zyntiq Logo"
                            width={140}
                            height={45}
                            className="object-contain"
                        />
                    </div>
                    <Link href="/" className="flex items-center text-gray-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:bg-white/10 text-sm font-medium">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Link>
                </div>
            </div>

            {/* Content Wrapper with padding for fixed header */}
            <div className="pt-28 pb-10 px-3 md:px-6">
                <Suspense fallback={<div className="text-white text-center pt-20">Loading...</div>}>
                    <EnrollContent />
                </Suspense>
            </div>

            <Footer />
        </div>
    );
}
