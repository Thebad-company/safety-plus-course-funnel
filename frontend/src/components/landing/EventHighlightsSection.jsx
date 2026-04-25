import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Users, BookOpen, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CountdownTimer from './CountdownTimer';

const EventHighlightsSection = () => {
    const highlights = [
        {
            icon: PlayCircle,
            title: "Live PPE Demos",
            desc: "Experience the durability of our industrial gear. We'll be running impact and stress tests on our flagship helmets and gloves live at the stand.",
            color: "text-orange",
            bg: "bg-orange/5"
        },
        {
            icon: Users,
            title: "Expert Consultations",
            desc: "Book a 1-on-1 slot with our NEBOSH-certified safety auditors to discuss your specific workplace challenges and compliance needs.",
            color: "text-blue-600",
            bg: "bg-blue-600/5"
        },
        {
            icon: BookOpen,
            title: "Exclusive Resources",
            desc: "Visit us to collect physical copies of our '2024 Safety Compliance Master Checklist' and 'B2B Procurement ROI Guide'.",
            color: "text-orange",
            bg: "bg-orange/5"
        }
    ];

    return (
        <section className="py-24 bg-white overflow-hidden" id="event-highlights">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Left Side: Image Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1 relative"
                    >
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50">
                            <img
                                src="/ppe-demo-event.png"
                                alt="SafetyPlus Live Demo at NEC Birmingham"
                                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                            />
                            {/* Overlay Badge */}
                            <div className="absolute top-8 left-8 bg-navy/90 backdrop-blur-md text-white p-6 rounded-2xl border border-white/10 shadow-2xl">
                                <div className="flex items-center gap-3 mb-2">
                                    <ShieldCheck className="w-6 h-6 text-red-600" />
                                    <span className="font-black text-xl tracking-tighter">Stand 2B90</span>
                                </div>
                                <div className="text-sm font-bold text-white/60 uppercase tracking-widest">NEC Birmingham</div>
                            </div>
                        </div>

                        {/* Decorative background shape */}
                        <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-orange/5 rounded-full -z-10 blur-3xl"></div>
                    </motion.div>

                    {/* Right Side: Text Content */}
                    <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
                            <div className="inline-flex items-center gap-2">
                                <span className="text-red-600 font-black text-xs uppercase tracking-[0.3em]">The Experience</span>
                            </div>
                            <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                                <span className="text-navy/40 font-black text-[9px] uppercase tracking-widest leading-none">Event<br />Starts In:</span>
                                <CountdownTimer targetDate="2026-04-28T09:00:00" />
                            </div>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-black text-navy mb-8 leading-tight">
                            What to Expect at <br />
                            <span className="text-red-600">SafetyPlus Stand 2B90 at The Health & Safety Event</span>
                        </h2>

                        <div className="space-y-8 mb-12">
                            {highlights.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex gap-6 group"
                                >
                                    <div className={`w-16 h-16 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                                        <item.icon className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-orange transition-colors">
                                            {item.title}
                                        </h3>
                                        <p className="text-slate-600 leading-relaxed font-medium">
                                            {item.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                className="h-14 px-10 rounded-xl bg-navy text-white hover:bg-blue font-bold shadow-xl border-none group"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Pre-Book Meeting Slot
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button
                                variant="outline"
                                className="h-14 px-10 rounded-xl border-navy/20 font-bold hover:bg-slate-50 transition-all text-navy"
                                onClick={() => document.getElementById('nebosh')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                View Training Calendar
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventHighlightsSection;
