import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, ShieldCheck, TrendingDown, Scale, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NEBOSHFocusSection = () => {
    const benefits = [
        {
            icon: ShieldCheck,
            title: "Global Recognition",
            desc: "Internationally recognized certification that sets the gold standard in health and safety."
        },
        {
            icon: TrendingDown,
            title: "Risk Reduction",
            desc: "Equip your team to identify and mitigate risks before they lead to incidents."
        },
        {
            icon: Scale,
            title: "Legal Compliance",
            desc: "Ensure your business meets and exceeds UK legal safety requirements."
        }
    ]

    return (
        <section className="py-24 overflow-hidden relative" id="nebosh" style={{ backgroundColor: '#0B1F3A', color: 'white' }}>
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-blue/10 skew-x-12 translate-x-1/2" style={{ backgroundColor: 'rgba(30, 58, 138, 0.1)' }}></div>
            
            <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-20 right-[20%] w-40 h-40 border border-white/5 rounded-full"
            />
            
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1"
                    >
                        <div className="inline-block px-4 py-1.5 rounded-lg font-bold text-sm mb-6" style={{ backgroundColor: 'rgba(249, 115, 22, 0.2)', color: '#F97316' }}>
                            Institutional Authority
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight text-white">
                            NEBOSH — The Global <br/>
                            <span style={{ color: '#F97316' }}>Standard in Safety</span>
                        </h2>
                        <p className="text-xl mb-10 leading-relaxed font-medium" style={{ color: '#F8FAFC' }}>
                            Certified training isn't just an expense—it's a critical investment in your business's longevity. NEBOSH is the globally recognized benchmark for workplace safety excellence.
                        </p>
                        
                        <div className="grid gap-6 mb-12">
                            {[
                                { icon: ShieldCheck, title: "Recognized Certification", desc: "The Gold Standard that mandatory for high-risk industrial operations." },
                                { icon: TrendingDown, title: "Reduced Incidents", desc: "Measurably decrease workplace accidents and downtime through expert pathing." },
                                { icon: Scale, title: "Lower Insurance Risks", desc: "Certified workforces often qualify for lower insurance premiums and legal protection." }
                            ].map((benefit, idx) => (
                                <div key={idx} className="flex gap-4 items-start group">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 group-hover:text-white transition-all" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', color: '#F97316' }}>
                                        <benefit.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-1 text-white">{benefit.title}</h3>
                                        <p className="font-medium" style={{ color: '#CBD5E1' }}>{benefit.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <Button 
                            className="font-black h-14 px-10 rounded-xl group border-none"
                            style={{ backgroundColor: '#F97316', color: 'white' }}
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Get Corporate Training Details
                            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </motion.div>
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex-1"
                    >
                        <div className="relative">
                            <div className="absolute inset-0 blur-[80px] rounded-full" style={{ backgroundColor: 'rgba(249, 115, 22, 0.2)' }}></div>
                            <div className="relative bg-white p-4 rounded-[2rem] shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                <img 
                                    src="/nebosh-certificate.png" 
                                    alt="NEBOSH Certificate" 
                                    className="w-full h-auto rounded-xl shadow-inner"
                                />
                                <div className="absolute -bottom-6 -right-6 text-white font-black px-6 py-3 rounded-xl shadow-xl border-4 border-white transform -rotate-3" style={{ backgroundColor: '#F97316' }}>
                                    Official Award in H&S
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default NEBOSHFocusSection
