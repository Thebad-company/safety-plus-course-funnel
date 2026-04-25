import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldCheck, History, Users } from "lucide-react";

const stats = [
    {
        icon: Award,
        value: "Course",
        label: "Walkthrough",
        description: "A deep-dive into the NEBOSH curriculum and team certification paths."
    },
    {
        icon: ShieldCheck,
        value: "Compliance",
        label: "Expert Advice",
        description: "Direct guidance on meeting strict UK H&S standards and legal requirements."
    },
    {
        icon: Users,
        value: "PPE",
        label: "Live Demos",
        description: "Touch and feel the latest industrial safety gear and managed inventory tech."
    },
    {
        icon: History,
        value: "1-on-1",
        label: "VIP Sessions",
        description: "Private consultation slots for complex corporate safety requirements."
    }
];

export default function ExperienceSection() {
    return (
        <section className="py-24 bg-white relative overflow-hidden" id="experience">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-orange font-semibold text-sm uppercase tracking-widest">Event Experience</span>
                        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold text-navy leading-tight">
                            What You'll Experience <br /><span className="text-orange italic">at Stand 2B90</span>
                        </h2>
                        <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                            We're bringing more than just products to NEC Birmingham. We're bringing expertise, technology, and real-world safety solutions that you can touch and feel.
                        </p>
                        <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                            Whether you're looking to upgrade your PPE supply chain or certify your workforce, our experts are on hand to provide personalized guidance.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <div className="bg-navy/5 border border-navy/10 rounded-xl p-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white">
                                    <ShieldCheck className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-navy">Stand 2B90</div>
                                    <div className="text-xs text-slate-500">NEC Birmingham</div>
                                </div>
                            </div>
                            <div className="bg-orange/5 border border-orange/10 rounded-xl p-4 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-orange flex items-center justify-center text-white">
                                    <Award className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-orange">NEBOSH Gold</div>
                                    <div className="text-xs text-slate-500">Learning Partner</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-orange/20 transition-all group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-navy mb-6 group-hover:bg-orange group-hover:text-white transition-colors">
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <div className="text-3xl font-extrabold text-navy mb-1">{stat.value}</div>
                                <div className="text-sm font-bold text-orange uppercase tracking-wider mb-3">{stat.label}</div>
                                <p className="text-sm text-slate-500 leading-relaxed">{stat.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
