import React from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Clock, GraduationCap, FileCheck } from 'lucide-react'

const PainPointsSection = () => {
    const points = [
        { icon: GraduationCap, title: "Uncertified Workforce", desc: "Employees lacking recognized safety certifications like NEBOSH creates massive liability." },
        { icon: AlertTriangle, title: "Financial Penalties", desc: "HSE non-compliance leads to heavy fines, legal fees, and potential business shutdowns." },
        { icon: FileCheck, title: "Insurance Risks", desc: "Uncertified teams and non-standard PPE can void insurance claims during an incident." },
        { icon: Clock, title: "Procurement Gaps", desc: "Managing multiple vendors for PPE and training leads to inconsistent safety standards." }
    ]

    return (
        <section className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
            
            {/* Abstract Shapes */}
            <div className="absolute top-20 right-10 w-64 h-64 bg-red-600/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue/5 rounded-full blur-3xl -z-10" />
            
            <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-1/4 left-10 w-16 h-16 border border-red-600/10 rounded-2xl rotate-12 -z-10"
            />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mb-20 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="text-red-600 font-bold text-xs uppercase tracking-[0.3em]">Critical Risks</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-navy tracking-tight leading-[1.1] relative">
                        Most workplaces fail <br/>
                        <span className="relative inline-block">
                            <span className="text-red-600 italic relative z-10">Safety Compliance</span>
                        </span> because:
                    </h2>
                    <p className="mt-8 text-lg md:text-xl text-slate-600 max-w-2xl font-medium">
                        Ignoring certification and structured safety training isn't just a risk—it's an active threat to your business continuity and insurance coverage.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {points.map((point, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ y: 30, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative p-10 bg-white rounded-[2.5rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 hover:border-red-600/30 hover:shadow-[0_40px_80px_-20px_rgba(220,38,38,0.15)] transition-all duration-500 overflow-hidden"
                        >
                            {/* Card Accent */}
                            <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 rounded-bl-[5rem] -mr-12 -mt-12 group-hover:bg-red-600/10 transition-colors" />
                            
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 mb-10 shadow-inner group-hover:shadow-red-600/30 group-hover:-rotate-3">
                                <point.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-navy mb-4 group-hover:text-red-600 transition-colors">{point.title}</h3>
                            <p className="text-slate-500 leading-relaxed text-sm font-medium">{point.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default PainPointsSection
