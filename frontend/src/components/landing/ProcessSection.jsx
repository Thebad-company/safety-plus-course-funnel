import React from "react";
import { motion } from "framer-motion";
import { ClipboardList, Box, Truck, ShieldCheck, ArrowRight, GraduationCap } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: ClipboardList,
        title: "Assess Workplace",
        desc: "Our expert safety consultants analyze your specific site hazards and existing certification gaps.",
    },
    {
        number: "02",
        icon: Box,
        title: "Recommend PPE",
        desc: "We curate a high-performance PPE inventory optimized for your risk profile and team size.",
    },
    {
        number: "03",
        icon: GraduationCap,
        title: "Train Workforce",
        desc: "We deliver NEBOSH-certified training to your key personnel, embedding a culture of safety.",
    },
    {
        number: "04",
        icon: ShieldCheck,
        title: "Ensure Compliance",
        desc: "Long-term partnership with automated restocks and ongoing certification management.",
    },
];

export default function ProcessSection() {
    return (
        <section className="relative py-24 md:py-32 overflow-hidden flex items-center bg-navy" id="process">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/40 to-navy" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center mb-20 p-10 rounded-[2.5rem] bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl"
                >
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-orange animate-pulse" />
                        <span className="text-orange font-bold text-xs uppercase tracking-[0.3em]">The SafetyPlus Method</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
                        From Assessment to <span className="text-orange">Certification</span>
                    </h2>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
                        A seamless, end-to-end framework that guarantees a safer workplace and a more compliant workforce.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20 relative">
                    {steps.map((step, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl flex flex-col items-start text-left group hover:-translate-y-2 transition-all duration-500 relative"
                        >
                            {/* Card Decorative Shape */}
                            <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange/5 rounded-full group-hover:scale-150 transition-transform duration-500" />

                            <div className="w-full flex justify-between items-start mb-8 relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-orange/10 flex items-center justify-center text-orange group-hover:bg-orange group-hover:text-white transition-all duration-500 shadow-inner group-hover:rotate-6">
                                    <step.icon className="w-7 h-7" />
                                </div>
                                <span className="text-4xl font-black text-slate-100 group-hover:text-orange/10 transition-colors">
                                    {step.number}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-orange transition-colors relative z-10">
                                {step.title}
                            </h3>
                            <p className="text-slate-500 text-sm font-medium leading-relaxed relative z-10">
                                {step.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <button
                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                        className="bg-orange hover:bg-orange/90 text-white px-12 py-6 rounded-2xl font-black text-xl shadow-xl transition-all hover:scale-105 active:scale-95 group inline-flex items-center gap-3"
                    >
                        Start Your Assessment
                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </button>
                </motion.div>
            </div>
        </section>
    );
}