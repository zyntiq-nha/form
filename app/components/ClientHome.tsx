'use client';

import { useRouter } from 'next/navigation';
import Hero from './Hero';
import About from './About';
import Courses from './Courses';
import Pricing from './Pricing';
import Navbar from './Navbar';
import Footer from './Footer';

export default function ClientHome() {
    const router = useRouter();

    const handlePlanSelect = (id: string) => {
        router.push(`/enroll?plan=${id}`);
    };

    return (
        <main className="min-h-screen bg-[var(--background)] overflow-x-hidden">
            {/* Global Navbar */}
            <Navbar />
            <Hero />
            <About />
            <Courses />
            <Pricing onSelectPlan={handlePlanSelect} />
            <Footer />
        </main>
    );
}
