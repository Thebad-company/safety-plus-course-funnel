import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, Package, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";

const CertificationBundleSection = () => {
    const benefits = [
        "NEBOSH Gold Learning Partnership",
        "Bulk PPE Managed Inventory",
        "Automated Compliance Dashboard",
        "Expert Consultation Included"
    ];

    return (
        <section className="py-24 bg-slate-50 relative overflow-hidden" id="packages">
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/10 text-orange text-sm font-bold mb-6 uppercase tracking-wider border border-orange/20">
                            <GraduationCap className="w-4 h-4" />
                            <span>Enterprise Excellence</span>
                        </div>
                        
                        <h2 className="text-4xl md:text-6xl font-black text-navy mb-8 leading-[1.1]">
                            Corporate NEBOSH <br/>
                            <span className="text-orange italic">Training Program</span>
                        </h2>
                        
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl font-medium">
                            PPE Supply + NEBOSH Training bundles designed for enterprise efficiency. Eliminate fragmented safety management and ensure 100% compliance readiness.
                        </p>

                        <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-10">
                            <h4 className="text-sm font-black text-navy uppercase tracking-widest mb-6 flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange rounded-full"></span>
                                Why Bundle With SafetyPlus?
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                    { title: "Consolidated Billing", level: "Finance Friendly" },
                                    { title: "Priority Training Slots", level: "NEBOSH Certified" },
                                    { title: "Inventory Auto-Restock", level: "Bulk Supply" },
                                    { title: "Annual Audit Support", level: "Compliance" },
                                    { title: "Custom Branding", level: "Workwear" },
                                    { title: "Risk Assessments", level: "Expert Guided" }
                                ].map((course, i) => (
                                    <div key={i} className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-orange/20 transition-colors">
                                        <span className="font-bold text-navy text-sm">{course.title}</span>
                                        <span className="text-[10px] font-black text-orange uppercase tracking-tighter">{course.level}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-y-6 gap-x-4 mb-10">
                            {benefits.map((benefit, i) => (
                                <div key={i} className="flex items-center gap-3 group">
                                    <div className="w-6 h-6 rounded-full bg-orange/10 flex items-center justify-center group-hover:bg-orange transition-colors">
                                        <CheckCircle2 className="w-4 h-4 text-orange group-hover:text-white" />
                                    </div>
                                    <span className="font-bold text-slate-700 text-sm">{benefit}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button 
                                size="lg" 
                                className="h-16 px-10 rounded-2xl bg-navy text-white hover:bg-blue font-bold text-lg group shadow-xl hover:shadow-blue/20 border-none"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Secure My Free Consultation
                                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex-1 w-full"
                    >
                        <div className="relative p-10 bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange/10 rounded-full blur-3xl -mr-16 -mt-16" />
                            
                            <div className="space-y-8">
                                <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-center gap-6 group hover:border-orange/20 transition-all">
                                    <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <Package className="w-8 h-8 text-slate-400 group-hover:text-orange transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl mb-1 text-navy">01. Bulk Gear Selection</h4>
                                        <p className="text-slate-500 text-sm font-medium">Select certified PPE tailored to your specific risk profile.</p>
                                    </div>
                                </div>

                                <div className="p-6 rounded-3xl bg-orange/5 border-2 border-orange/20 flex items-center gap-6 relative shadow-lg shadow-orange/5">
                                    <div className="w-16 h-16 rounded-2xl bg-orange text-white flex items-center justify-center shadow-lg">
                                        <GraduationCap className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl mb-1 text-orange">02. NEBOSH Certification</h4>
                                        <p className="text-orange/80 text-sm font-bold">Enroll your team in gold-standard safety training.</p>
                                    </div>
                                    <div className="absolute -top-3 right-6 px-3 py-1 bg-orange text-white text-[10px] font-black uppercase rounded-full">Differentiator</div>
                                </div>

                                <div className="p-6 rounded-3xl bg-navy text-white flex items-center gap-6 group">
                                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center group-hover:bg-blue transition-colors">
                                        <ShieldCheck className="w-8 h-8 text-blue group-hover:text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-black text-xl mb-1">03. Total Compliance</h4>
                                        <p className="text-white/60 text-sm font-medium">Enjoy long-term safety planning and audit-ready operations.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CertificationBundleSection;
