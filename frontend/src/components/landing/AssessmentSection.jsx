import React from 'react'
import { motion } from 'framer-motion'
import { Search, ClipboardCheck, Lightbulb, Calendar, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const AssessmentSection = () => {
    const steps = [
        {
            icon: Search,
            title: "Identify Certification Gaps",
            desc: "Uncover which roles lack mandatory safety certifications."
        },
        {
            icon: ClipboardCheck,
            title: "Evaluate Team Readiness",
            desc: "Assess if your workforce is prepared for NEBOSH standard training."
        },
        {
            icon: Lightbulb,
            title: "Business Impact Audit",
            desc: "Understand the ROI of moving to a certified safety model."
        }
    ]

    return (
        <section className="py-24 bg-white" id="nebosh">
            <div className="container mx-auto px-4">
                <div className="bg-slate-50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
                    {/* Decorative element */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-orange/5 rounded-full -mr-32 -mt-32"></div>
                    
                    <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
                        <div className="flex-1">
                            <h2 className="text-4xl md:text-5xl font-black text-navy mb-6 relative">
                                Free <span className="relative inline-block">
                                    <span className="text-blue-600 italic relative z-10">NEBOSH Readiness Check</span>
                                    <svg className="absolute -inset-x-2 -bottom-1 w-[110%] h-4 text-blue-600/20" viewBox="0 0 200 20" preserveAspectRatio="none">
                                        <path d="M5,15 Q50,5 100,15 T195,15" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                                    </svg>
                                </span> at Our Stand
                            </h2>
                            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                                Don't wait for an audit to find your gaps. Book a free 1-on-1 readiness check at Stand 2B90 to evaluate your team's certification status and safety compliance.
                            </p>
                            
                            <div className="space-y-8 mb-12">
                                {steps.map((step, idx) => (
                                    <div key={idx} className="flex gap-6 items-start">
                                        <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center text-orange shrink-0">
                                            <step.icon className="w-7 h-7" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-navy mb-1">{step.title}</h3>
                                            <p className="text-slate-500">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <Button 
                                className="bg-navy hover:bg-blue text-white font-bold h-14 px-10 rounded-xl group shadow-xl hover:shadow-blue/20"
                                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                Reserve Your Check-Up
                                <Calendar className="w-5 h-5 ml-2" />
                            </Button>
                        </div>
                        
                        <div className="flex-1 w-full max-w-md">
                            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                                <div className="text-center mb-8">
                                    <div className="text-2xl font-black text-navy mb-2">Reserve Your Slot</div>
                                    <div className="text-slate-500">Only 5 slots available per day</div>
                                </div>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((day) => (
                                        <div key={day} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-orange/30 transition-colors group cursor-pointer">
                                            <div className="font-bold text-navy">Day {day} — April {27 + day}</div>
                                            <div className="text-orange font-bold text-sm bg-orange/10 px-3 py-1 rounded-lg group-hover:bg-orange group-hover:text-white transition-colors">Slots Open</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                                    <p className="text-sm text-slate-400">Limited to one assessment per company. <br/>First come, first served.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AssessmentSection
