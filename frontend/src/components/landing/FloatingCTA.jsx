import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Phone, MessageSquare, ArrowRight } from 'lucide-react'

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
        >
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden lg:flex bg-white border border-slate-100 shadow-2xl rounded-full px-6 py-3 items-center gap-3"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="Expert" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-left relative">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider leading-none">Stand 2B90</p>
                <p className="text-xs font-bold text-navy">NEC Birmingham</p>
                {/* Tiny Scribble */}
                <svg className="absolute -right-6 top-0 w-4 h-4 text-orange opacity-40 rotate-12" viewBox="0 0 20 20">
                  <path d="M2,10 Q10,2 18,10" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </div>
            </motion.div>

            <Button
              size="lg"
              className="rounded-full shadow-2xl h-14 px-8 bg-orange hover:bg-orange/90 text-navy font-black flex items-center gap-2 group border-none"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book VIP Slot
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default FloatingCTA
