
'use client';

import { motion } from 'framer-motion';
import { PLANS } from '../data';
import { Check, Star } from 'lucide-react';

interface PricingProps {
    onSelectPlan: (planId: string) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
    return (
        <section className="py-20 px-6 relative overflow-hidden bg-transparent">
            {/* Bg Gradient */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Choose Your Plan</h2>
                    <p className="text-gray-400">Flexible learning options for every goal</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {PLANS.map((plan, idx) => {
                        const isPremium = plan.id === 'premium';
                        return (
                            <motion.div
                                key={plan.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className={`relative flex flex-col p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2
                  ${isPremium
                                        ? 'bg-gradient-to-b from-purple-900/60 to-purple-900/20 border-[var(--color-zyntiq-accent)] shadow-[0_0_30px_rgba(217,70,239,0.2)]'
                                        : 'glass-panel border-white/10 hover:border-purple-500/30'
                                    }`}
                            >
                                {isPremium && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--color-zyntiq-accent)] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                        <Star className="w-3 h-3 fill-white" /> Best Value
                                    </div>
                                )}

                                <h3 className="text-2xl font-bold mb-2 text-white">{plan.title}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-3xl font-bold text-white">₹{(plan as any).price}</span>
                                    {plan.id === 'individual' && <span className="text-gray-500 text-sm">/course</span>}
                                </div>
                                <p className="text-sm text-gray-400 mb-6 min-h-[40px]">{plan.description}</p>

                                <ul className="space-y-3 mb-8 flex-1">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                                            <Check className="w-4 h-4 text-[var(--color-zyntiq-accent)] mt-0.5 shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => onSelectPlan(plan.id)}
                                    className={`w-full py-3 rounded-lg font-semibold transition-all
                    ${isPremium
                                            ? 'bg-[var(--color-zyntiq-accent)] text-white hover:bg-pink-600 shadow-lg'
                                            : 'bg-white/10 text-white hover:bg-white/20'
                                        }`}
                                >
                                    Select Plan
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
