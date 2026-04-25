import React from "react";
import { motion } from "framer-motion";

const logos = [
    "/clients/logo-1.webp",
    "/clients/logo-2.avif",
    "/clients/logo-3.webp",
    "/clients/logo-4.avif",
    "/clients/logo-5.webp",
    "/clients/logo-6.avif",
    "/clients/logo-7.avif"
];

const ClientsSection = () => {
    return (
        <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
            <div className="container mx-auto px-4 mb-12">
                <div className="text-center space-y-4">
                    <span className="text-orange font-bold text-xs uppercase tracking-[0.3em]">Institutional Trust</span>
                    <h2 className="text-2xl md:text-3xl font-black text-navy tracking-tight">Accredited by Global Safety Bodies</h2>
                </div>
            </div>

            <div className="container mx-auto px-4 mb-12">
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-70 grayscale hover:grayscale-0 transition-all">
                    {/* Certification Names as Authority Markers */}
                    {["NEBOSH GOLD", "ISO 9001", "ISO 14001", "CE CERTIFIED", "HSE COMPLIANT", "UKAS ACCREDITED"].map((cert, i) => (
                        <div key={cert} className="text-xl md:text-2xl font-black text-slate-300 hover:text-navy transition-colors tracking-tighter">
                            {cert}
                        </div>
                    ))}
                </div>
            </div>

            <div className="relative flex overflow-hidden group border-t border-slate-50 pt-12">
                <motion.div
                    animate={{ x: [0, -1600] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 30,
                            ease: "linear",
                        },
                    }}
                    className="flex items-center gap-20 px-10 whitespace-nowrap"
                >
                    {/* Mock Client Logos or placeholders */}
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                        <div key={num} className="text-2xl font-black text-slate-200 italic tracking-tighter shrink-0">
                            PARTNER_ORG_{num}
                        </div>
                    ))}
                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                        <div key={`dup-${num}`} className="text-2xl font-black text-slate-200 italic tracking-tighter shrink-0">
                            PARTNER_ORG_{num}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ClientsSection;
