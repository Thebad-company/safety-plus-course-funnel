import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, FileCheck, GraduationCap } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const SolutionsSection = () => {
  const solutions = [
    { 
      icon: ShieldCheck, 
      title: "PPE Supply", 
      desc: "Reliable bulk supply of high-grade, certified safety equipment tailored to your industry's specific needs." 
    },
    { 
      icon: FileCheck, 
      title: "Compliance & Certification", 
      desc: "Ensure your workplace meets all safety standards with our audit support and compliance certification services." 
    },
    { 
      icon: GraduationCap, 
      title: "NEBOSH Training", 
      desc: "Globally recognized certification and employee safety training to build a robust safety culture." 
    }
  ]

  return (
    <section className="py-24 bg-white" id="solutions">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange font-bold text-xs uppercase tracking-[0.3em] mb-4 block">The SafetyPlus Method</span>
          <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight text-navy">Corporate Safety & Compliance Program</h2>
          <p className="text-xl text-slate-600 font-medium">Positioning your business for long-term safety, efficiency, and full legal compliance.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              icon: ShieldCheck, 
              title: "Bulk Safety Supply", 
              desc: "Institutional-grade PPE procurement with volume-based pricing and managed inventory." 
            },
            { 
              icon: FileCheck, 
              title: "Compliance Auditing", 
              desc: "Deep-dive safety audits to ensure your workplace meets strict UK legal and H&S standards." 
            },
            { 
              icon: GraduationCap, 
              title: "NEBOSH Training", 
              desc: "Corporate team certification to build a world-class safety culture and reduce workplace incidents." 
            }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group p-8 bg-zinc-50 rounded-3xl border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div className="flex gap-6 items-start">
                <div className="w-14 h-14 shrink-0 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <item.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-lg font-medium">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SolutionsSection
