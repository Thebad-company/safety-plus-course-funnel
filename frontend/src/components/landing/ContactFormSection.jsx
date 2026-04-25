import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ArrowRight, CheckCircle2, Loader2, Sparkles } from "lucide-react";

export default function ContactFormSection() {
    const [form, setForm] = useState({
        name: "", email: "", phone: "", industry: "", requirement: "", visit_date: ""
    });
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setSubmitting(false);
        setSubmitted(true);
    };

    return (
        <section id="contact" className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-orange font-bold text-sm uppercase tracking-[0.2em]">The Health & Safety Event</span>
                        <h2 className="mt-4 text-4xl md:text-5xl font-black text-navy tracking-tight leading-tight">
                            Book Your <br/><span className="text-orange italic">Consultation</span>
                        </h2>
                        <p className="mt-6 text-slate-600 text-lg leading-relaxed max-w-xl">
                            Join us at NEC Birmingham (Stand 2B90). Secure a dedicated 1-on-1 session with our safety consultants to discuss your bulk supply and NEBOSH certification needs.
                        </p>
                        <div className="mt-10 space-y-6">
                            {[
                                "Live equipment demonstrations",
                                "NEBOSH course guidance & pathing",
                                "Exclusive event-only bundle pricing",
                                "Free Safety & Compliance Assessment",
                            ].map((item) => (
                                <motion.div 
                                    key={item} 
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    className="flex items-center gap-4"
                                >
                                    <div className="w-6 h-6 rounded-lg bg-orange/10 flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-4 h-4 text-orange" />
                                    </div>
                                    <span className="text-base text-navy font-medium">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative min-h-[600px] flex items-center"
                    >
                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.form 
                                    key="form"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onSubmit={handleSubmit} 
                                    className="w-full bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl p-8 md:p-12 space-y-6 relative"
                                >
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name *</Label>
                                            <Input required className="rounded-xl border-slate-200 h-12 focus:ring-orange/20" placeholder="John Smith" value={form.name} onChange={e => handleChange("name", e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Work Email *</Label>
                                            <Input required type="email" className="rounded-xl border-slate-200 h-12 focus:ring-orange/20" placeholder="john@company.co.uk" value={form.email} onChange={e => handleChange("email", e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Phone Number *</Label>
                                            <Input required className="rounded-xl border-slate-200 h-12 focus:ring-orange/20" placeholder="07XXX XXX XXX" value={form.phone} onChange={e => handleChange("phone", e.target.value)} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Industry</Label>
                                            <Select value={form.industry} onValueChange={v => handleChange("industry", v)}>
                                                <SelectTrigger className="rounded-xl border-slate-200 h-12 focus:ring-orange/20"><SelectValue placeholder="Select industry" /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="construction">Construction</SelectItem>
                                                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                                                    <SelectItem value="warehousing">Warehousing & Logistics</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary Requirement *</Label>
                                            <Select required value={form.requirement} onValueChange={v => handleChange("requirement", v)}>
                                                <SelectTrigger className="rounded-xl border-slate-200 h-12 focus:ring-orange/20"><SelectValue placeholder="What do you need?" /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="ppe">Bulk PPE & Supplies</SelectItem>
                                                    <SelectItem value="training">NEBOSH Training</SelectItem>
                                                    <SelectItem value="both">Both (PPE + Training)</SelectItem>
                                                    <SelectItem value="consultation">Compliance Consultation</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Preferred Visit Date</Label>
                                            <Select value={form.visit_date} onValueChange={v => handleChange("visit_date", v)}>
                                                <SelectTrigger className="rounded-xl border-slate-200 h-12 focus:ring-orange/20"><SelectValue placeholder="Select day" /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="apr28">April 28th</SelectItem>
                                                    <SelectItem value="apr29">April 29th</SelectItem>
                                                    <SelectItem value="apr30">April 30th</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full bg-navy text-white rounded-2xl py-6 font-bold text-lg hover:bg-blue transition-all shadow-xl flex items-center justify-center gap-3 mt-4"
                                    >
                                        {submitting ? <Loader2 className="w-6 h-6 animate-spin" /> : "Secure My Consultation"}
                                        {!submitting && <ArrowRight className="w-5 h-5" />}
                                    </motion.button>

                                    <p className="text-[10px] text-center text-slate-400 font-medium uppercase tracking-widest pt-2">
                                        We'll contact you to confirm your specific time slot.
                                    </p>
                                </motion.form>
                            ) : (
                                <motion.div 
                                    key="success"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="w-full bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl p-12 text-center relative overflow-hidden"
                                >
                                    <div className="absolute top-0 left-0 w-full h-2 bg-green-500" />
                                    <div className="w-24 h-24 rounded-3xl bg-green-50 flex items-center justify-center mx-auto mb-10 border border-green-100 relative">
                                        <CheckCircle2 className="w-12 h-12 text-green-500" />
                                        <motion.div 
                                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute inset-0 bg-green-500/20 rounded-3xl"
                                        />
                                    </div>
                                    
                                    <h3 className="text-3xl font-black text-navy mb-4">Consultation Secured!</h3>
                                    <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-sm mx-auto">
                                        Thank you, <span className="text-navy font-bold">{form.name}</span>. Your request has been logged. A specialist will reach out within 2 hours to finalize your slot.
                                    </p>
                                    
                                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 inline-flex flex-col items-center gap-2 mb-10">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Your Stand Location</span>
                                        <span className="text-2xl font-black text-navy">NEC Birmingham • <span className="text-orange">Stand 2B90</span></span>
                                    </div>

                                    <Button 
                                        variant="outline"
                                        className="w-full rounded-xl h-14 border-slate-200 text-slate-500 font-bold hover:bg-slate-50"
                                        onClick={() => setSubmitted(false)}
                                    >
                                        Submit Another Request
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}