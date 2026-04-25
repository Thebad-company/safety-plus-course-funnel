import React from 'react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const Navbar = () => {
  const navLinks = [
    { name: 'Pillars', href: '#solutions' },
    { name: 'NEBOSH', href: '#nebosh' },
    { name: 'Industries', href: '#industries' },
    { name: 'Process', href: '#process' },
    { name: 'Results', href: '#results' },
  ]

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100"
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/safety-plus-logo.png" alt="SafetyPlus Logo" className="h-10 w-auto" />
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-navy uppercase tracking-widest">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-orange transition-colors">
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <Button 
            className="h-12 px-8 bg-orange hover:bg-orange/90 text-navy font-black tracking-tight rounded-xl"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Book VIP Slot
          </Button>
          
          {/* Mobile Nav */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="w-6 h-6 text-navy" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-8 pt-16">
              <SheetHeader className="text-left">
                <SheetTitle className="flex items-center gap-2">
                  <img src="/safety-plus-logo.png" alt="SafetyPlus Logo" className="h-8 w-auto" />
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-lg font-bold text-navy hover:text-orange p-2 transition-colors border-b border-slate-100"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="mt-4 flex flex-col gap-3">
                  <Button 
                    className="w-full h-14 bg-orange text-navy font-black"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Book VIP Slot
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
