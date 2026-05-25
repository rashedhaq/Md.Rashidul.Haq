import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="layout-container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="text-center mb-20"
        >
          <motion.h2 
            variants={{
              hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Education <span className="bg-gradient-to-r from-[#4f46e5] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent inline-block">Timeline</span>
          </motion.h2>
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="text-white/40 text-lg max-w-2xl mx-auto"
          >
            My academic journey and milestones that shaped my professional expertise.
          </motion.p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line with flowing gradient */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/[0.03] -translate-x-1/2 overflow-hidden">
            <motion.div 
              animate={{ 
                y: ["-100%", "100%"],
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute inset-0 w-full bg-gradient-to-b from-transparent via-brand-light to-transparent opacity-40 shadow-[0_0_15px_rgba(99,102,241,0.5)]" 
            />
          </div>

          <div className="space-y-12 md:space-y-24">
            {PORTFOLIO_DATA.education.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Dot with multiple glow layers */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
                    className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center"
                  >
                    <div className="absolute inset-0 bg-brand-light/30 blur-lg rounded-full animate-pulse" />
                    <div className="absolute inset-0 border border-brand-light/40 rounded-full animate-[ping_3s_linear_infinite]" />
                    <div className="w-full h-full rounded-full bg-dark border-2 border-brand-light flex items-center justify-center shadow-[0_0_25px_rgba(99,102,241,0.5)] relative z-10 transition-transform duration-500 hover:rotate-12">
                      <GraduationCap size={16} className="md:size-5 text-brand-light" />
                    </div>
                  </motion.div>
                </div>
 
                {/* Content Card */}
                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${i % 2 === 0 ? "md:pl-20" : "md:pr-20 md:text-right"}`}>
                  <motion.div 
                    whileHover={{ 
                      y: -10, 
                      scale: 1.02,
                      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
                    }}
                    className="relative p-7 md:p-12 rounded-[2.5rem] md:rounded-[4rem] group transition-all duration-500 overflow-hidden"
                  >
                    {/* Premium Card Background */}
                    <div className="absolute inset-0 bg-dark/40 backdrop-blur-2xl border border-white/5 group-hover:border-white/10 transition-colors duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-light/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Shimmer Effect */}
                    <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] md:rounded-[4rem] pointer-events-none">
                      <motion.div 
                        animate={{ 
                          x: ["-100%", "200%"],
                        }}
                        transition={{ 
                          duration: 3, 
                          repeat: Infinity, 
                          ease: "linear",
                          repeatDelay: 2
                        }}
                        className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -rotate-45"
                      />
                    </div>

                    {/* Left/Right indicator (Dynamic Glow) */}
                    <div className={`absolute -bottom-16 -right-16 w-32 h-32 bg-brand-light/10 blur-[60px] opacity-0 group-hover:opacity-50 transition-opacity duration-700`} />
                    
                    <div className="relative z-10">
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className={`inline-block px-4 py-1.5 bg-brand-light/10 border border-brand-light/20 rounded-full text-brand-light font-display font-black text-[9px] md:text-[10px] uppercase tracking-[0.3em] mb-6 shadow-sm`}
                      >
                        {item.year}
                      </motion.div>

                      <motion.h4 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-2xl md:text-4xl font-display font-black text-white group-hover:text-brand-light transition-colors duration-500 leading-tight mb-2"
                      >
                        {item.degree}
                      </motion.h4>

                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="text-white/60 text-base md:text-xl font-medium mb-6 flex items-center md:justify-end gap-2"
                      >
                        {i % 2 !== 0 && (
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-light hidden md:block" />
                        )}
                        {item.institution}
                        {i % 2 === 0 && (
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-light" />
                        )}
                      </motion.p>
                      
                      {/* GPA Badge with specialized animation */}
                      {item.gpa && (
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          className={`flex items-center gap-2 mb-8 ${i % 2 !== 0 ? "md:justify-end" : ""}`}
                        >
                          <div className="px-4 py-2 bg-white/[0.03] border border-white/5 rounded-2xl flex items-center gap-3 group-hover:border-brand-light/20 group-hover:bg-brand-light/5 transition-all duration-500">
                            <span className="flex h-2 w-2 relative">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-light opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-light"></span>
                            </span>
                            <span className="text-[11px] md:text-[12px] font-black uppercase tracking-[0.2em] bg-gradient-to-r from-brand-light to-[#ec4899] bg-clip-text text-transparent">
                              {item.gpa}
                            </span>
                          </div>
                        </motion.div>
                      )}

                      <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="text-white/30 text-xs md:text-sm leading-relaxed italic border-t border-white/5 pt-6 group-hover:text-white/50 transition-colors duration-500"
                      >
                        {item.description}
                      </motion.p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
