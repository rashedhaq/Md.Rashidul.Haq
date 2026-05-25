import { motion } from "motion/react";
import { Heart, ArrowUp } from "lucide-react";
import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-white/5 bg-dark relative overflow-hidden group/footer">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-24 bg-brand/5 blur-[100px] pointer-events-none" />

      <div className="layout-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-8"
        >
          {/* Logo - Left Corner */}
          <div className="flex-1 flex justify-start order-1">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 cursor-pointer group"
              onClick={scrollToTop}
            >
              <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center group-hover:bg-brand/20 transition-all duration-300">
                <span className="text-brand-light text-xs italic font-black">RH</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-display font-bold tracking-tighter text-white">RASHIDUL<span className="text-brand-light leading-none">.</span></span>
                <span className="text-[8px] uppercase tracking-widest text-[#4f46e5] font-black italic opacity-40">Software Engineer</span>
              </div>
            </motion.div>
          </div>

          {/* Copyright - Middle */}
          <div className="order-3 md:order-2 flex-1 flex justify-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold italic text-center">
              © {currentYear} <span className="text-white/50">Rashidul Haq</span>. All Rights Reserved.
            </p>
          </div>

          {/* Credits - Right Corner */}
          <div className="flex-1 flex justify-end items-center gap-6 order-2 md:order-3">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] uppercase tracking-widest text-neutral-subtle/30 flex items-center justify-end gap-2 font-black italic">
                Built with <Heart size={10} className="text-brand-light animate-pulse" /> Bangladesh.
              </p>
            </div>
            
            {/* Back to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ 
                y: -8, 
                scale: 1.1,
                transition: { type: "spring", stiffness: 400, damping: 15 }
              }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white/[0.03] backdrop-blur-xl border border-white/5 flex items-center justify-center group transition-all hover:bg-gradient-to-br hover:from-brand/10 hover:to-indigo-600/20 hover:border-brand-light/40 shadow-[0_0_30px_rgba(99,102,241,0.1)] relative overflow-hidden"
            >
              {/* Premium Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand/5 via-transparent to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-2 bg-brand-light/5 blur-2xl opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-700" />
              
              {/* Shimmer line */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              
              <ArrowUp size={20} className="text-white/30 group-hover:text-brand-light transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
              
              {/* Subtle Indicator */}
              <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-brand-light/20 group-hover:bg-brand-light group-hover:scale-125 transition-all duration-500" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
