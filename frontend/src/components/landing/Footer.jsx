import React from "react";
import { motion } from "framer-motion";
import { Shield, Mail, Phone, MapPin, ShieldCheck, Award, ArrowRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-navy pt-24 pb-12 overflow-hidden relative text-white">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
                    {/* Brand */}
                    <div className="space-y-8">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white/5 p-4 rounded-2xl border border-white/10 inline-block backdrop-blur-sm"
                        >
                            <img src="/safety-plus-logo.png" alt="SafetyPlus Logo" className="h-14 w-auto" />
                        </motion.div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                            Established in 1988, we are the UK's leading single-source partner for NEBOSH-certified training and bulk PPE supply.
                        </p>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-2 border border-white/10">
                                <ShieldCheck className="w-4 h-4 text-orange" />
                                <span className="text-[10px] font-bold text-white uppercase tracking-widest">ISO 9001</span>
                            </div>
                            <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-2 border border-white/10">
                                <Award className="w-4 h-4 text-orange" />
                                <span className="text-[10px] font-bold text-white uppercase tracking-widest">NEBOSH Gold</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8">Event Presence</h4>
                        <ul className="space-y-4">
                            <li className="text-sm text-slate-400">
                                <span className="text-orange font-bold">Stand 2B90</span>
                            </li>
                            <li className="text-sm text-slate-400">
                                The Health & Safety Event
                            </li>
                            <li className="text-sm text-slate-400">
                                NEC Birmingham
                            </li>
                            <li className="text-sm text-slate-400">
                                28–30 April
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8">Expertise</h4>
                        <ul className="space-y-4">
                            {["NEBOSH Certification", "Bulk PPE Procurement", "Compliance Auditing", "Managed Inventory", "Custom Workwear"].map(l => (
                                <li key={l}>
                                    <span className="text-sm text-slate-400 flex items-center group">
                                        <ArrowRight className="w-3 h-3 mr-2 text-orange" />
                                        {l}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-8">Head Office</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-orange" />
                                </div>
                                <span className="text-slate-400 text-sm leading-relaxed">
                                    Unit 82B, Rolfe Street, Smethwick, Birmingham, B66 2AX
                                </span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-orange" />
                                </div>
                                <a href="tel:01215558446" className="text-slate-400 text-sm hover:text-orange transition-colors font-medium">
                                    0121 555 8446
                                </a>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5 text-orange" />
                                </div>
                                <a href="mailto:sales@safetyplus.co.uk" className="text-slate-400 text-sm hover:text-orange transition-colors font-medium">
                                    sales@safetyplus.co.uk
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <p className="text-xs text-slate-500 font-medium">© 2026 SafetyPlus UK. All rights reserved.</p>
                        <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">From Safety Gear to Safety Certification</p>
                    </div>
                    <div className="flex items-center flex-wrap justify-center md:justify-end gap-8">
                        {/* Credit Section */}
                        <div className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 border border-white/30 bg-white/15 shadow-sm hover:shadow-md hover:bg-white/20 transition-all duration-300">
                            <a
                                href="https://fabulousmedia.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                                aria-label="FabulousMedia"
                            >
                                <img
                                    src="https://play.fabulousmedia.in/sitecredit/images/fabulousmedia.svg"
                                    alt="FabulousMedia"
                                    className="h-3 w-auto"
                                    loading="lazy"
                                    width="80"
                                    height="12"
                                />
                            </a>
                            <div className="h-3 w-px bg-white/30 transition-colors duration-300"></div>
                            <a
                                href="https://gocommercially.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                                aria-label="GoCommercially"
                            >
                                <img
                                    src="https://play.fabulousmedia.in/sitecredit/images/gocommercially.svg"
                                    alt="GoCommercially"
                                    className="h-3 w-auto"
                                    loading="lazy"
                                    width="80"
                                    height="12"
                                />
                            </a>
                        </div>
                        <div className="flex gap-8">
                            <a href="#" className="text-xs text-slate-500 hover:text-orange transition-colors font-medium">Privacy Policy</a>
                            <a href="#" className="text-xs text-slate-500 hover:text-orange transition-colors font-medium">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}