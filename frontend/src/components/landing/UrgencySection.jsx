import React from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const UrgencySection = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto bg-navy rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
                    {/* Background Accents */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl -mr-48 -mt-48" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue/10 rounded-full blur-3xl -ml-32 -mb-32" />

                    <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/20 text-orange text-sm font-bold uppercase tracking-wider">
                                <Clock className="w-4 h-4 animate-pulse" />
                                <span>Limited Consultation Slots Remaining</span>
                            </div>
                            
                            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                                Secure Your <br/>
                                <span className="text-orange italic">NEBOSH Consultation</span>
                            </h2>
                            
                            <p className="text-xl text-slate-300 font-medium">
                                We are booking 1-on-1 NEBOSH readiness checks and business compliance audits for The Health & Safety Event. Over 70% of slots are already taken.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="w-12 h-12 rounded-xl bg-orange flex items-center justify-center text-navy font-black text-xl">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400 uppercase font-black tracking-widest">Location</div>
                                        <div className="text-white font-bold">Stand 2B90</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="w-12 h-12 rounded-xl bg-blue flex items-center justify-center text-white">
                                        <Calendar className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-slate-400 uppercase font-black tracking-widest">Dates</div>
                                        <div className="text-white font-bold">28–30 April</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-10 text-center space-y-8">
                            <div className="space-y-2">
                                <div className="text-5xl md:text-7xl font-black text-orange tabular-nums tracking-tighter">
                                    08
                                </div>
                                <div className="text-xs text-slate-400 uppercase font-black tracking-[0.4em]">Slots Available Per Day</div>
                            </div>

                            <div className="h-px bg-white/10 w-full" />

                            <Button 
                                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                                size="lg" 
                                className="w-full h-20 rounded-2xl bg-orange text-white hover:bg-white hover:text-navy font-black text-xl shadow-2xl transition-all hover:scale-105 active:scale-95 group border-none"
                            >
                                Secure My Free Consultation
                                <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" />
                            </Button>

                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                                Instant confirmation via email
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UrgencySection;
