import React from 'react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Shield, CheckCircle, ArrowRight, Sparkles } from 'lucide-react'

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-8 pb-20 overflow-hidden bg-white">
            {/* Minimal Header Replacement */}
            <div className="absolute top-0 left-0 w-full z-20 pt-10">
                <div className="container mx-auto px-4 flex items-center justify-between">
                    <img src="/safety-plus-logo.png" alt="SafetyPlus Logo" className="h-12 w-auto" />
                    <Button 
                        className="font-black text-white uppercase tracking-widest text-xs sm:text-sm bg-orange hover:bg-navy transition-all rounded-xl h-12 px-8 shadow-lg hover:shadow-orange/20 border-none"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Free Safety Audit
                    </Button>
                </div>
            </div>

            {/* Background decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] -z-10 overflow-hidden">
                {/* Large Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-orange/5 to-transparent" />

                {/* Dynamic Floating Shapes */}
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, 0]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-40 right-[10%] w-24 h-24 bg-orange/10 rounded-3xl blur-xl"
                />
                <motion.div
                    animate={{
                        y: [0, 30, 0],
                        rotate: [0, -15, 0]
                    }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-[5%] w-32 h-32 bg-blue/5 rounded-full blur-2xl"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute top-20 left-1/4 w-64 h-64 border-2 border-dashed border-orange/20 rounded-full"
                />

                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'radial-gradient(circle, #0B1F3A 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <div className="container mx-auto px-4 relative mt-20">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center lg:text-left relative"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange/10 text-orange font-bold text-xs uppercase tracking-widest mb-6 border border-orange/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange"></span>
                            </span>
                            The Health & Safety Event | Stand 2B90
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-navy leading-tight mb-6 relative">
                            Is Your Workplace <br />
                            <span className="text-blue italic relative inline-block">
                                NEBOSH-Compliant?
                                <svg className="absolute -bottom-2 left-0 w-full h-3 text-orange/40" viewBox="0 0 400 20" preserveAspectRatio="none">
                                    <path d="M0,10 Q100,20 200,10 T400,10" stroke="currentColor" strokeWidth="4" fill="none" />
                                </svg>
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            From Bulk PPE Supply to Certified NEBOSH Training—we ensure your team is protected and your business is legally compliant.
                            <strong> Visit Stand 2B90 at NEC Birmingham.</strong>
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-full sm:w-auto"
                            >
                                <Button
                                    size="lg"
                                    className="w-full h-20 px-12 text-xl rounded-2xl bg-orange text-white hover:bg-orange/90 transition-all shadow-2xl hover:shadow-orange/30 font-black group border-none relative overflow-hidden"
                                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                                >
                                    <span className="relative z-10 flex items-center gap-3">
                                        Secure My Free Consultation
                                        <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                                    </span>
                                    {/* Subtle shine effect */}
                                    <motion.div
                                        animate={{ x: ['-100%', '200%'] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
                                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                                    />
                                </Button>
                            </motion.div>
                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full sm:w-auto h-20 px-8 text-lg rounded-2xl border-navy/20 font-bold hover:bg-slate-50 transition-all text-navy"
                                onClick={() => document.getElementById('nebosh')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                NEBOSH Readiness Check
                            </Button>
                        </div>

                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mb-12">
                            <div className="flex items-center gap-2 text-slate-700 font-semibold">
                                <CheckCircle className="w-5 h-5 text-orange" />
                                <span>Certified PPE solutions</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-700 font-semibold">
                                <CheckCircle className="w-5 h-5 text-orange" />
                                <span>NEBOSH training programs</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-700 font-semibold">
                                <CheckCircle className="w-5 h-5 text-orange" />
                                <span>Compliance & audit support</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 relative"
                    >
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                            <img
                                src="/hero-b2b.png"
                                alt="SafetyPlus B2B Industrial Safety and NEBOSH Training"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        {/* Event Badge */}
                        <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hidden md:block">
                            <div className="text-navy font-black text-3xl mb-1 tracking-tight">NEC Birmingham</div>
                            <div className="text-orange font-bold text-lg">28–30 April | Stand 2B90</div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
