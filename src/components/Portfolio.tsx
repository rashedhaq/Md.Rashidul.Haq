import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Code2, Award, Cpu, ArrowRight, Github, X, CheckCircle2, ChevronRight, Zap } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function Portfolio({ 
  activeTab, 
  setActiveTab, 
  onShowComingSoon 
}: { 
  activeTab: string, 
  setActiveTab: (tab: string) => void,
  onShowComingSoon?: () => void 
}) {
  const [activeProjectDetails, setActiveProjectDetails] = useState<string | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  const displayedProjects = showAllProjects 
    ? PORTFOLIO_DATA.projects 
    : PORTFOLIO_DATA.projects.slice(0, 8);

  const tabs = [
    { id: "Projects", label: "Projects", icon: Code2 },
    { id: "Certificates", label: "Certificates", icon: Award },
    { id: "Tech Stack", label: "Tech Stack", icon: Cpu },
  ];

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
           style={{ 
             backgroundImage: `linear-gradient(to right, #ffffff11 1px, transparent 1px), linear-gradient(to bottom, #ffffff11 1px, transparent 1px)`,
             backgroundSize: '40px 40px' 
           }} 
      />

      <div className="layout-container relative z-10">
        {/* Header content */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.8 },
              visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
            }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-brand-light text-[10px] font-bold uppercase tracking-widest mb-6"
          >
            <Zap size={10} /> <span>Recent Works</span>
          </motion.div>
          
          <motion.h2 
            variants={{
              hidden: { opacity: 0, y: 30, filter: "blur(5px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="text-4xl md:text-6xl font-display font-black text-white mb-6 relative inline-block tracking-tight"
          >
            Portfolio <span className="bg-gradient-to-r from-[#4f46e5] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent inline-block">Showcase</span>
            <div className="absolute -inset-x-10 -inset-y-4 bg-brand/10 blur-3xl rounded-full opacity-30 -z-10" />
          </motion.h2>
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="text-white/40 text-sm md:text-base leading-relaxed px-4"
          >
            Innovative solutions crafted with modern technologies. Explore my professional projects, academic achievements, and technical roadmap.
          </motion.p>
        </motion.div>

        {/* Custom Tabs */}
        <div className="flex justify-center mb-16 py-4 pb-8 -mx-6 px-6 overflow-hidden">
          <div className="inline-flex p-1.5 bg-dark/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] gap-1 md:gap-3 overflow-x-auto max-w-full shadow-2xl scrollbar-hide no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 md:px-14 py-3 md:py-5 rounded-[1.5rem] transition-all duration-300 relative whitespace-nowrap overflow-hidden group ${
                  activeTab === tab.id 
                    ? "text-white" 
                    : "text-white/30 hover:text-white/50"
                }`}
              >
                <tab.icon size={16} className={`transition-colors md:size-[18px] ${activeTab === tab.id ? "text-brand-light" : "group-hover:text-white/40"}`} />
                <span className="font-display font-bold text-xs md:text-base tracking-wider uppercase">{tab.label}</span>
                
                {activeTab === tab.id && (
                  <motion.div 
                    layoutId="tab-active-bg"
                    className="absolute inset-0 bg-[#7c3aed] -z-10"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                  />
                )}
                {activeTab === tab.id && (
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 blur-[2px]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <AnimatePresence mode="wait">
          {activeTab === "Projects" ? (
            <div className="flex flex-col gap-10 md:gap-14">
              <motion.div 
                key="projects-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6"
              >
                {displayedProjects.map((project, i) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="glossy-card rounded-[1.2rem] md:rounded-[2rem] overflow-hidden group border-white/5 hover:border-brand/40 transition-all duration-500 flex flex-col h-full shadow-2xl relative"
                  >
                  <div className="reflection-line" />
                  
                  {/* Project Image */}
                  <div className="aspect-[16/11] overflow-hidden relative m-1 md:m-2 rounded-[0.8rem] md:rounded-[1.4rem]">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-80" />
                  </div>
                  
                  <div className="p-3 md:p-5 pt-1 md:pt-2 flex flex-col flex-grow text-center sm:text-left relative">
                    <div className="hidden sm:flex items-center gap-1.5 md:gap-2 mb-1.5 md:mb-2">
                      <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-brand-light animate-pulse" />
                      <span className="text-brand-light/70 text-[7px] md:text-[9px] font-bold uppercase tracking-[0.2em]">{project.category}</span>
                    </div>
                    <h4 className="text-[10px] md:text-base lg:text-lg font-display font-bold text-white mb-1.5 md:mb-3 group-hover:text-brand-light transition-colors leading-tight line-clamp-1 md:line-clamp-2">
                      {project.title}
                    </h4>
                    <p className="hidden md:block text-white/30 text-[12px] leading-relaxed mb-4 flex-grow line-clamp-2">
                      {project.description}
                    </p>
                    
                    {/* Tech Stack Tags */}
                    <div className="hidden lg:flex flex-wrap gap-1.5 mb-5 opacity-60 group-hover:opacity-100 transition-opacity">
                      {project.tags?.slice(0, 3).map((tag: string) => (
                        <span 
                          key={tag} 
                          className="px-2 py-0.5 bg-white/[0.03] border border-white/10 rounded-full text-white/40 text-[7px] font-black uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-between pt-2.5 md:pt-4 border-t border-white/5 mt-auto gap-2">
                      <div className="flex items-center gap-1.5 w-full sm:w-auto">
                        {project.liveLink ? (
                          <motion.a 
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ 
                              scale: 1.05, 
                              y: -1,
                              transition: { type: "spring", stiffness: 400, damping: 10 }
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 md:px-5 py-2.5 bg-blue-500/10 backdrop-blur-2xl text-white text-[9px] font-black uppercase tracking-widest rounded-xl transition-all border border-blue-500/30 hover:border-blue-500/60 hover:bg-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.15)] group/link"
                          >
                            <span className="relative z-10 flex items-center gap-2 text-blue-100">
                              Live <ExternalLink size={10} className="text-blue-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                            </span>
                          </motion.a>
                        ) : (
                          <motion.button 
                            onClick={onShowComingSoon}
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 md:px-5 py-2.5 bg-white/5 backdrop-blur-2xl text-white/40 text-[9px] font-black uppercase tracking-widest rounded-xl transition-all border border-white/10 hover:border-white/20 group/link"
                          >
                            <span className="relative z-10 flex items-center gap-2">
                              Live <ExternalLink size={10} />
                            </span>
                          </motion.button>
                        )}
                        
                        <motion.a 
                          href={project.link} 
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1, y: -1, backgroundColor: "rgba(168, 85, 247, 0.1)" }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2.5 bg-white/5 backdrop-blur-2xl text-white/50 hover:text-white rounded-xl border border-white/10 hover:border-purple-500/50 transition-all flex items-center justify-center shadow-lg"
                        >
                          <Github size={16} />
                        </motion.a>
                      </div>

                      <motion.button 
                        onClick={() => setActiveProjectDetails(activeProjectDetails === project.title ? null : project.title)}
                        whileHover={{ 
                          scale: 1.02, 
                          y: -1,
                          backgroundColor: "rgba(255, 255, 255, 0.08)"
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:flex-1 flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 bg-purple-500/10 backdrop-blur-2xl text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-xl transition-all border border-purple-500/30 hover:border-purple-500/60 hover:bg-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.15)] group/btn"
                      >
                        <span className="relative z-10 flex items-center gap-2 text-purple-100">
                          {activeProjectDetails === project.title ? "Close" : "Details"} <ArrowRight size={10} className={`text-purple-300 transition-transform ${activeProjectDetails === project.title ? "rotate-90" : "group-hover/btn:translate-x-1"}`} />
                        </span>
                      </motion.button>
                    </div>

                    {/* CONTEXTUAL POPOVER: Technical Feature Reveal */}
                    <AnimatePresence>
                      {activeProjectDetails === project.title && (
                        <motion.div
                          initial={{ opacity: 0, x: 20, scale: 0.95 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 10, scale: 0.98 }}
                          transition={{ type: "spring", damping: 20, stiffness: 200 }}
                          className="absolute inset-x-2 bottom-20 z-[100] bg-[#0c0c0e]/95 backdrop-blur-3xl p-6 rounded-[1.5rem] border border-brand/30 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(99,102,241,0.2)] flex flex-col"
                        >
                          {/* Premium Technical Arrow Indicator */}
                          <div className="absolute -bottom-2 right-12 w-4 h-4 bg-[#0c0c0e] border-r border-b border-brand/30 rotate-45" />

                          <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-3">
                              <div className="p-1.5 bg-brand/10 rounded-lg">
                                <Code2 size={12} className="text-brand-light" />
                              </div>
                              <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50">Tech Architecture</h5>
                            </div>
                            <button 
                              onClick={() => setActiveProjectDetails(null)}
                              className="p-2 hover:bg-white/10 rounded-full transition-all group/close"
                            >
                              <X size={14} className="text-white/30 group-hover/close:text-white group-hover/close:rotate-90 transition-all" />
                            </button>
                          </div>

                          <div className="flex-grow overflow-y-auto custom-scrollbar space-y-3.5 pr-1 max-h-[180px]">
                            {project.features?.map((feature: string, idx: number) => (
                              <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + (idx * 0.05) }}
                                className="flex items-start gap-3.5 group/feat"
                              >
                                <div className="mt-1.5 w-1 h-1 rounded-full bg-brand-light/60 group-hover/feat:bg-brand-light transition-colors shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                                <p className="text-[11px] md:text-[12px] text-white/50 group-hover/feat:text-white transition-colors leading-relaxed font-medium">
                                  {feature}
                                </p>
                              </motion.div>
                            ))}
                          </div>

                          <div className="pt-5 mt-4 border-t border-white/5 flex flex-wrap gap-2">
                            {project.tags?.slice(0, 4).map((tag: string) => (
                              <span key={tag} className="px-2.5 py-1 bg-brand/5 border border-brand/20 rounded-md text-brand-light/40 text-[8px] font-bold uppercase tracking-widest">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
                ))}
              </motion.div>


              {PORTFOLIO_DATA.projects.length > 8 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="flex justify-center"
                >
                  <motion.button
                    onClick={() => setShowAllProjects(!showAllProjects)}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -2,
                      boxShadow: "0 0 30px rgba(79, 70, 229, 0.2)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative flex items-center gap-3 px-8 py-4 bg-white/[0.05] backdrop-blur-2xl border border-white/10 hover:border-brand/50 rounded-2xl text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 shadow-2xl overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10">
                      {showAllProjects ? "Show Less" : "See All Projects"}
                    </span>
                    <motion.div
                      animate={{ rotate: showAllProjects ? 180 : 0 }}
                      className="relative z-10"
                    >
                      <ChevronRight size={16} className="text-brand-light group-hover:translate-x-1 transition-transform" />
                    </motion.div>
                  </motion.button>
                </motion.div>
              )}
            </div>

          ) : activeTab === "Certificates" ? (
            <motion.div 
              key="certificates"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6"
            >
              {PORTFOLIO_DATA.certificates.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -8, scale: 1.01 }}
                  className="glossy-card rounded-[1.2rem] md:rounded-[2rem] overflow-hidden group border-white/10 hover:border-[#7c3aed]/50 transition-all duration-500 shadow-2xl p-1.5 md:p-2"
                >
                  <div className="reflection-line" />
                  <div className="aspect-[4/3] overflow-hidden relative rounded-[0.8rem] md:rounded-[1.4rem]">
                    <img 
                      src={cert.image} 
                      alt={cert.title} 
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2 bg-dark/80 backdrop-blur-md px-2 py-1 rounded-full border border-white/10 flex items-center gap-1 md:gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-green-500" />
                      <span className="text-[7px] md:text-[9px] font-bold text-white uppercase tracking-tighter">Verified</span>
                    </div>
                  </div>
                  <div className="p-2 md:p-5 pt-2.5 md:pt-4 text-center sm:text-left">
                    <div className="hidden sm:flex items-center gap-2 mb-1.5 md:mb-3">
                       <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#a855f7]/10 border border-[#a855f7]/20 rounded-md">
                         <Award size={8} className="md:size-[10px] text-[#a855f7]" /> 
                         <span className="text-[#a855f7] text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em]">{cert.issuer}</span>
                       </div>
                    </div>
                    <h4 className="text-[10px] md:text-sm lg:text-base font-display font-bold text-white/90 group-hover:text-white transition-colors line-clamp-2 leading-tight">
                      {cert.title}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="tech"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3 md:gap-4"
            >
              {PORTFOLIO_DATA.techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="relative group bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] hover:border-brand/40 rounded-[1rem] md:rounded-[1.5rem] p-3 md:p-5 flex flex-col items-center justify-center aspect-square transition-all duration-300 shadow-xl overflow-hidden"
                >
                  {/* Outer Glow */}
                  <div className="absolute -inset-1 bg-brand/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
 
                  <div className="relative z-10 w-8 h-8 md:w-12 md:h-12 mb-2 md:mb-3 flex items-center justify-center">
                    <img 
                      src={tech.icon} 
                      alt={tech.name} 
                      className="w-full h-full object-contain relative z-10 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
  
                  <span className="relative z-10 text-white/50 group-hover:text-white font-display font-bold text-[8px] md:text-[11px] tracking-wide transition-colors">
                    {tech.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-600/5 blur-[130px] rounded-full pointer-events-none translate-x-1/4" />
    </section>
  );
}
