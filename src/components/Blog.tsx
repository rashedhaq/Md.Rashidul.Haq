import { motion } from "motion/react";
import { BookOpen, ArrowRight, Sparkles } from "lucide-react";
import React from "react";

export default function Blog({ onShowFullBlog }: { onShowFullBlog?: () => void }) {
  return (
    <section id="blog" className="py-24 relative overflow-hidden">
      <div className="layout-container relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="text-center mb-16"
        >
          <motion.h2 
            variants={{
              hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="text-3xl md:text-5xl font-display font-bold text-white mb-6"
          >
            My <span className="bg-gradient-to-r from-[#4f46e5] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent inline-block">Blog</span>
          </motion.h2>
          
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="text-white/40 text-lg max-w-2xl mx-auto mb-10"
          >
            Exploring technology, design, and the future of web development.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.9 },
              visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200 } }
            }}
          >
            <motion.button
              onClick={onShowFullBlog}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#4f46e5] to-[#a855f7] rounded-2xl text-white font-display font-bold shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_50px_rgba(99,102,241,0.5)] transition-all group"
            >
              <BookOpen size={20} />
              Read My Blog
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Placeholder for Blog Coming Soon or Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto p-12 rounded-[3.5rem] overflow-hidden group"
        >
          <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-3xl border border-white/5 rounded-[3.5rem]" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#4f46e5]/5 via-transparent to-[#ec4899]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
          
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:border-brand-light/30 transition-colors shadow-2xl">
              <Sparkles className="text-brand-light animate-pulse" size={32} />
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">Something exciting is coming!</h3>
            <p className="text-white/40 text-lg max-w-xl">
              I'm currently crafting some deep dives into React optimizations, animation techniques, and UX design. Stay tuned for the launch!
            </p>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand/10 blur-[80px] rounded-full" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-indigo-600/10 blur-[80px] rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
