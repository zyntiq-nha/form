
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COURSES, PLANS, VACS } from '../data';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Image from 'next/image';

interface EnrollmentFormProps {
    selectedPlanId: string | null;
}

export default function EnrollmentForm({ selectedPlanId }: EnrollmentFormProps) {
    const [step, setStep] = useState(1); // 1: Details & Plan, 2: Course Selection, 3: Payment

    // User Details
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: ''
    });

    // Selection State
    const [plan, setPlan] = useState<string>('individual');
    const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
    const [selectedVAC, setSelectedVAC] = useState<string | null>(null);

    // Payment State
    const [transactionId, setTransactionId] = useState('');
    const [paymentConfirmed, setPaymentConfirmed] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    useEffect(() => {
        if (selectedPlanId) {
            setPlan(selectedPlanId);
            // Reset courses on plan change from outside
            setSelectedCourses([]);
            setSelectedVAC(null);
        }
    }, [selectedPlanId]);

    // Logic Handlers
    const handlePlanChange = (newPlan: string) => {
        setPlan(newPlan);
        setSelectedCourses([]);
        setSelectedVAC(null);

        if (newPlan === 'premium') {
            // Auto-select all
            setSelectedCourses(COURSES.map(c => c.id));
        }
    };

    const handleCourseToggle = (courseId: string) => {
        if (plan === 'premium') return;

        if (selectedCourses.includes(courseId)) {
            setSelectedCourses(prev => prev.filter(id => id !== courseId));
        } else {
            // Validation Check
            if (plan === 'basic' && selectedCourses.length >= 8) {
                setStatusMsg({ type: 'error', text: "Basic Plan allows only 8 courses." });
                return;
            }
            if (plan === 'standard' && selectedCourses.length >= 18) {
                setStatusMsg({ type: 'error', text: "Standard Plan allows up to 18 courses." });
                return;
            }
            setSelectedCourses(prev => [...prev, courseId]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // 1. Validate Personal Details
        if (!formData.name || !formData.email || !formData.phone) {
            setStatusMsg({ type: 'error', text: "Please fill in all personal details." });
            return;
        }

        // 2. Validate Selection Logic
        if (plan === 'individual' && selectedCourses.length === 0) {
            setStatusMsg({ type: 'error', text: "Please select at least one course." });
            return;
        }
        if (plan === 'basic' && selectedCourses.length !== 8) {
            setStatusMsg({ type: 'error', text: "Please select exactly 8 courses for Basic Plan." });
            return;
        }
        if (plan === 'standard') {
            if (selectedCourses.length > 18) {
                setStatusMsg({ type: 'error', text: "Standard Plan allows max 18 courses." });
                return;
            }
            if (!selectedVAC) {
                setStatusMsg({ type: 'error', text: "Please select a Value Added Certificate (VAC)." });
                return;
            }
        }

        // 3. Validate Payment
        if (!transactionId.trim()) {
            setStatusMsg({ type: 'error', text: "Please enter your Transaction ID." });
            return;
        }
        if (!paymentConfirmed) {
            setStatusMsg({ type: 'error', text: "Please confirm the payment checkbox." });
            return;
        }

        setIsSubmitting(true);
        setStatusMsg(null);

        try {
            // 1. Create User
            const { data: userData, error: userError } = await supabase
                .from('users')
                .insert([{ name: formData.name, email: formData.email, phone: formData.phone }])
                .select()
                .single();

            if (userError) throw userError;

            // 2. Create Enrollment (storing Transaction ID in payment_proof_url column for now or we can rename col in DB?)
            // We will store it in 'payment_proof_url' field or add new field. 
            // Since user didn't ask to change DB schema explicitly but said 'instead of attaching screenshot', 
            // reusing the column or storing it as text is easiest without migration.
            // Let's treat 'payment_proof_url' as 'payment_reference' in code logic.

            const { error: enrollError } = await supabase
                .from('enrollments')
                .insert([{
                    user_id: userData.id,
                    plan_type: plan.charAt(0).toUpperCase() + plan.slice(1),
                    selected_courses: selectedCourses,
                    selected_vac: selectedVAC,
                    payment_proof_url: transactionId, // Storing ID here
                    amount: totalPrice,
                    status: 'pending'
                }]);

            if (enrollError) throw enrollError;

            setStatusMsg({ type: 'success', text: 'Enrollment Submitted Successfully! Our team will verify your payment and contact you shortly.' });
            // Reset form
            setFormData({ name: '', email: '', phone: '' });
            setTransactionId('');
            setPaymentConfirmed(false);
            setSelectedCourses([]);
            setSelectedVAC(null);
            setPlan('individual');

        } catch (err: any) {
            console.error(err);
            setStatusMsg({ type: 'error', text: err.message || 'Something went wrong.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    // Derived state for display
    const isPremium = plan === 'premium';
    const isStandard = plan === 'standard';
    const isBasic = plan === 'basic';
    const limit = isBasic ? 8 : isStandard ? 18 : 999;

    const totalPrice = plan === 'individual' ? selectedCourses.length * 399 :
        plan === 'basic' ? 599 :
            plan === 'standard' ? 899 : 1499;

    return (
        <section id="enrollment-form" className="py-20 px-2 md:px-6 bg-black/20"> {/* Blends with global gradient */}
            <div className="max-w-5xl mx-auto glass-panel p-5 sm:p-8 md:p-12 rounded-[2rem] border border-white/10 shadow-2xl">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-white mb-2">Join Zyntiq Today</h2>
                    <p className="text-gray-400">Complete the form below to start your journey.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">

                    {/* 1. Personal Details */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-[var(--color-zyntiq-accent)] flex items-center gap-2">
                            <span className="bg-[var(--color-zyntiq-accent)] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
                            Personal Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <input
                                type="text" placeholder="Full Name" required
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-zyntiq-accent)]"
                                value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                            />
                            <input
                                type="email" placeholder="Email Address" required
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-zyntiq-accent)]"
                                value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                            <input
                                type="tel" placeholder="Phone Number" required
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-zyntiq-accent)]"
                                value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* 2. Select Plan */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-semibold text-[var(--color-zyntiq-accent)] flex items-center gap-2">
                            <span className="bg-[var(--color-zyntiq-accent)] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
                            Select Plan
                        </h3>
                        {/* Plan Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {PLANS.map(p => (
                                <label key={p.id} className={`cursor-pointer border rounded-xl p-4 transition-all
                   ${plan === p.id
                                        ? 'bg-[var(--color-zyntiq-accent)]/20 border-[var(--color-zyntiq-accent)]'
                                        : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                        ${plan === p.id ? 'border-[var(--color-zyntiq-accent)]' : 'border-gray-500'}`}>
                                            {plan === p.id && <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-zyntiq-accent)]" />}
                                        </div>
                                        <div>
                                            <span className="font-semibold text-white block">{p.title}</span>
                                            <span className="text-[var(--color-zyntiq-accent)] text-xs font-bold">₹{(p as any).price}{p.id === 'individual' ? '/course' : ''}</span>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-gray-500 pl-8 leading-tight">{p.description}</p>
                                    {/* Invisible Radio for Tab behavior */}
                                    <input
                                        type="radio"
                                        name="plan"
                                        className="hidden"
                                        checked={plan === p.id}
                                        onChange={() => handlePlanChange(p.id)}
                                    />
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 3. Course Selection (Dynamic) */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={plan}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="space-y-6"
                        >
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-semibold text-[var(--color-zyntiq-accent)]">Select Courses</h3>
                                {!isPremium && (
                                    <span className={`text-sm font-medium px-3 py-1 rounded-full
                        ${selectedCourses.length > limit ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-gray-300'}`}>
                                        Selected: {selectedCourses.length} / {isPremium ? 'ALL' : limit === 999 ? 'Unlimited' : limit}
                                    </span>
                                )}
                            </div>

                            {/* Messages */}
                            {isBasic && <p className="text-yellow-400 text-sm">💡 Select exactly 8 courses.</p>}
                            {isPremium && <p className="text-green-400 font-bold text-lg">✨ Premium Plan includes ALL courses & VACs!</p>}

                            {!isPremium && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                                    {COURSES.map(course => (
                                        <label key={course.id} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="mt-1 w-4 h-4 rounded border-gray-600 text-[var(--color-zyntiq-accent)] focus:ring-[var(--color-zyntiq-accent)] bg-transparent"
                                                checked={selectedCourses.includes(course.id)}
                                                onChange={() => handleCourseToggle(course.id)}
                                            />
                                            <div>
                                                <div className="text-sm font-semibold text-white">{course.name}</div>

                                            </div>
                                        </label>
                                    ))}
                                </div>
                            )}

                            {/* VAC Selection for Standard */}
                            {isStandard && (
                                <div className="mt-8 pt-6 border-t border-white/10">
                                    <h4 className="text-lg font-semibold text-white mb-4">Select 1 Value Added Certificate (VAC)</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {VACS.map(vac => (
                                            <label key={vac.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer">
                                                <input
                                                    type="radio" name="vac"
                                                    className="w-4 h-4 text-[var(--color-zyntiq-accent)] focus:ring-[var(--color-zyntiq-accent)] bg-transparent"
                                                    checked={selectedVAC === vac.id}
                                                    onChange={() => setSelectedVAC(vac.id)}
                                                />
                                                <span className="text-sm text-gray-300">{vac.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>

                    {/* 4. Payment */}
                    <div className="space-y-6 pt-10 border-t border-white/10">
                        <h3 className="text-xl font-semibold text-[var(--color-zyntiq-accent)] flex items-center gap-2">
                            <span className="bg-[var(--color-zyntiq-accent)] text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">3</span>
                            Complete Payment
                        </h3>

                        <div className="grid md:grid-cols-2 gap-8">
                            {/* QR Code */}
                            <div className="space-y-4 flex flex-col items-center p-6 bg-white rounded-xl shadow-inner">
                                <div className="text-center">
                                    <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-bold mb-1">Payable Amount</p>
                                    <p className="text-4xl font-black text-black">₹{totalPrice}</p>
                                    {plan === 'individual' && selectedCourses.length > 0 && (
                                        <p className="text-[10px] text-gray-400 mt-1">{selectedCourses.length} Course(s) x ₹399</p>
                                    )}
                                </div>
                                <div className="relative w-48 h-48 bg-white rounded-lg flex items-center justify-center overflow-hidden border-2 border-gray-100">
                                    <Image
                                        src="/image.png"
                                        alt="Payment QR Code"
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <p className="text-black/60 font-medium text-xs text-center">Scan to Pay via UPI/Bank</p>
                            </div>

                            {/* Transaction ID Input */}
                            <div className="space-y-6 flex flex-col justify-center">
                                <div>
                                    <label className="block text-gray-300 text-sm font-medium mb-2">Transaction ID / UTR Number</label>
                                    <input
                                        type="text"
                                        placeholder="Enter Transaction ID (e.g. 1234567890)"
                                        required
                                        className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-[var(--color-zyntiq-accent)] transition-all font-mono"
                                        value={transactionId}
                                        onChange={e => setTransactionId(e.target.value)}
                                    />
                                    <p className="text-xs text-gray-500 mt-2">Please ensure the ID matches your payment receipt.</p>
                                </div>

                                <label className="flex items-start gap-3 cursor-pointer bg-white/5 p-4 rounded-lg border border-white/5 hover:bg-white/10 transition-colors">
                                    <input
                                        type="checkbox"
                                        required
                                        className="mt-1 w-5 h-5 rounded text-[var(--color-zyntiq-accent)] focus:ring-[var(--color-zyntiq-accent)] bg-transparent border-gray-500"
                                        checked={paymentConfirmed}
                                        onChange={e => setPaymentConfirmed(e.target.checked)}
                                    />
                                    <div className="text-sm">
                                        <p className="text-gray-300 font-medium">I confirm that I have transferred the payment.</p>
                                        <p className="text-gray-500 text-xs">I understand that enrollment is subject to payment verification.</p>
                                    </div>
                                </label>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 bg-gradient-to-r from-purple-600 to-[var(--color-zyntiq-accent)] text-white font-bold rounded-xl shadow-lg hover:shadow-purple-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? <Loader2 className="animate-spin" /> : 'Submit & Enroll'}
                                </button>

                                {statusMsg && (
                                    <div className={`p-4 rounded-lg text-center ${statusMsg.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {statusMsg.text}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </form>
            </div>
        </section>
    );
}
