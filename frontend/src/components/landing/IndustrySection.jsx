import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const industries = [
    {
        title: "Construction",
        image: "/construction-safety.png",
        problem: "Site accidents and HSE non-compliance leading to expensive project downtime.",
        solution: "Consolidated PPE supply chain paired with NEBOSH-certified on-site safety management.",
        outcome: "30% reduction in safety-related delays and full protection against liability claims.",
    },
    {
        title: "Manufacturing",
        image: "/manufacturing-safety.png",
        problem: "Inconsistent PPE usage and untrained workforce increasing operational risk.",
        solution: "Managed inventory systems + NEBOSH corporate training to build internal safety leadership.",
        outcome: "15% lower insurance premiums and a measurably improved workforce safety culture.",
    },
    {
        title: "Warehousing & Logistics",
        image: "/warehouse-safety.png",
        problem: "High-traffic operational areas lacking structured safety oversight and PPE standards.",
        solution: "Safety audit integration + custom workwear + NEBOSH readiness pathing for logistics managers.",
        outcome: "100% success rate in safety audits and zero-incident operational milestones.",
    },
];

export default function IndustrySection() {
    return (
        <section id="industries" className="py-24 lg:py-32 bg-zinc-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-2xl mx-auto mb-20 relative"
                >
                    {/* Background Shape */}
                    <div className="absolute -top-10 -left-10 w-32 h-32 bg-orange/5 rounded-full blur-2xl -z-10" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue/5 rounded-full blur-2xl -z-10" />
                    
                    <span className="text-orange font-bold text-sm uppercase tracking-[0.2em]">Industry Impact</span>
                    <h2 className="mt-4 text-4xl md:text-5xl font-black text-navy tracking-tight">
                        Proven Solutions <span className="text-orange italic">by Sector</span>
                    </h2>
                    <p className="mt-6 text-muted-foreground text-lg">
                        Real-world results where PPE supply meets certified expertise.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-10">
                    {industries.map((ind, i) => (
                        <motion.div
                            key={ind.title}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className="group relative bg-white rounded-[2rem] border border-zinc-100 overflow-hidden hover:border-red-500/20 hover:shadow-2xl hover:shadow-red-500/10 transition-all duration-500"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-colors duration-500 z-10" />
                                <img 
                                    src={ind.image} 
                                    alt={`${ind.title} industry`} 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent z-20" />
                                <div className="absolute bottom-6 left-8 right-8 z-30">
                                    <h3 className="text-3xl font-black text-white tracking-tight">{ind.title}</h3>
                                    <div className="w-12 h-1 bg-orange mt-3 transition-all duration-500 group-hover:w-full"></div>
                                </div>
                            </div>

                            <div className="p-8 lg:p-10 space-y-8">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                                        <div className="text-[11px] font-black text-red-600 uppercase tracking-[0.25em]">Problem</div>
                                    </div>
                                    <p className="text-sm text-slate-700 font-bold leading-relaxed">{ind.problem}</p>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue"></div>
                                        <div className="text-[11px] font-black text-blue uppercase tracking-[0.25em]">Solution</div>
                                    </div>
                                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{ind.solution}</p>
                                </div>

                                <div className="pt-8 border-t border-zinc-100">
                                    <div className="flex flex-col mb-6">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Outcome</span>
                                        <span className="text-xl font-black text-navy tracking-tight">{ind.outcome || ind.social}</span>
                                    </div>
                                    
                                    <Button
                                        variant="outline"
                                        className="w-full h-14 rounded-xl border-zinc-200 hover:border-orange hover:bg-orange/5 hover:text-orange font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 text-navy"
                                        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                                    >
                                        Discuss Your Case 
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}