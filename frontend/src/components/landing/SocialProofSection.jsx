import React from 'react'
import { motion } from 'framer-motion'
import { Star, ShieldCheck, Award, ThumbsUp, History, Quote } from 'lucide-react'

export default function SocialProofSection() {
  const testimonials = [
    {
      name: "Mark Henderson",
      role: "Operations Director",
      company: "Steel Dynamics",
      text: "SafetyPlus didn't just supply our PPE; they transformed our safety culture. Their NEBOSH training for our leads reduced our incident rate by 40%.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
      name: "Sarah Jenkins",
      role: "Compliance Manager",
      company: "LogiTrans UK",
      text: "The free assessment at their stand last year was a wake-up call. We now have a fully compliant, certified workforce and zero supply chain gaps.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
      name: "David Miller",
      role: "Health & Safety Lead",
      company: "Apex Construction",
      text: "The bundle of PPE supply and NEBOSH certification is a game-changer for B2B. It's the most efficient safety partnership we've ever had.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop"
    }
  ]

  const stats = [
    { label: "Incident Reduction", value: "-40%", icon: ShieldCheck, color: "from-red-600/20 to-red-600/5" },
    { label: "Compliance Rate", value: "100%", icon: Award, color: "from-blue-600/20 to-blue-600/5" },
    { label: "Client Retention", value: "98%", icon: ThumbsUp, color: "from-emerald-600/20 to-emerald-600/5" },
    { label: "Industry Authority", value: "35+ Yrs", icon: History, color: "from-amber-600/20 to-amber-600/5" },
  ]

  return (
    <section className="py-32 bg-white relative overflow-hidden" id="results">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 translate-x-1/4 -z-10"></div>
      <div className="absolute inset-0 opacity-[0.03] -z-10" 
           style={{ backgroundImage: 'radial-gradient(circle, #0B1F3A 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-red-600/10 text-red-600 font-bold text-xs uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-red-600"></span>
                Business Impact & ROI
            </div>
          <h2 className="text-4xl md:text-6xl font-black text-navy tracking-tight leading-tight">
            Real Results, <br/>
            <span className="text-red-600 underline decoration-red-600/10 underline-offset-8">Proven Safety ROI</span>
          </h2>
        </motion.div>

        {/* Stats Grid - Upgraded Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-navy rounded-3xl transform group-hover:-rotate-2 transition-transform duration-300 -z-10"></div>
              <div className="bg-navy border border-white/10 p-10 rounded-3xl h-full relative overflow-hidden flex flex-col items-center text-center">
                {/* Background Glow */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${stat.color} blur-2xl opacity-50`}></div>
                
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 text-red-600 border border-white/5 shadow-inner">
                  <stat.icon className="w-8 h-8" />
                </div>
                
                <div className="text-5xl font-black mb-3 tracking-tighter text-white tabular-nums">
                    {stat.value}
                </div>
                <div className="text-xs text-slate-400 font-black uppercase tracking-[0.2em]">
                    {stat.label}
                </div>

                {/* Decorative bar */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Testimonials - Upgraded Design */}
        <div className="grid lg:grid-cols-3 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -top-6 -left-6 text-red-600/10">
                <Quote className="w-24 h-24 rotate-180" />
              </div>
              
              <div className="relative bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 h-full flex flex-col">
                <div className="flex gap-1 mb-8">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                <p className="text-xl font-bold text-navy mb-10 leading-relaxed flex-grow">
                  "{t.text}"
                </p>
                
                <div className="flex items-center gap-5 pt-8 border-t border-slate-50 mt-auto">
                  <div className="relative">
                    <img 
                      src={t.image} 
                      alt={t.name} 
                      className="w-16 h-16 rounded-2xl object-cover ring-4 ring-slate-50" 
                    />
                    <div className="absolute -bottom-2 -right-2 bg-red-600 text-white p-1.5 rounded-lg shadow-lg">
                        <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                  </div>
                  <div>
                    <div className="font-black text-navy leading-none mb-1.5">{t.name}</div>
                    <div className="text-[11px] font-bold text-red-600 uppercase tracking-widest">{t.role}</div>
                    <div className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">{t.company}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

