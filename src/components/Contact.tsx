import { motion, AnimatePresence } from "motion/react";
import React, { useState, useEffect } from "react";
import { MessageSquare, Mail, Send, Share2, User, Linkedin, Instagram, Youtube, Github, Music2, ImagePlus, Pin, Facebook } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

const ICON_MAP = {
  Linkedin,
  Instagram,
  Youtube,
  Github,
  Music2,
  Facebook,
};

const SOCIAL_STYLES: Record<string, { bg: string, text: string, shadow: string, glow: string }> = {
  LinkedIn: { 
    bg: "bg-[#0077b5]/10", 
    text: "text-[#0077b5]", 
    shadow: "hover:shadow-[#0077b5]/20",
    glow: "bg-[#0077b5]"
  },
  Instagram: { 
    bg: "bg-[#e1306c]/10", 
    text: "text-[#e1306c]", 
    shadow: "hover:shadow-[#e1306c]/20",
    glow: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]"
  },
  Facebook: { 
    bg: "bg-[#1877f2]/10", 
    text: "text-[#1877f2]", 
    shadow: "hover:shadow-[#1877f2]/20",
    glow: "bg-[#1877f2]"
  },
  GitHub: { 
    bg: "bg-white/10", 
    text: "text-white", 
    shadow: "hover:shadow-white/10",
    glow: "bg-white"
  },
  Youtube: { 
    bg: "bg-[#ff0000]/10", 
    text: "text-[#ff0000]", 
    shadow: "hover:shadow-[#ff0000]/20",
    glow: "bg-[#ff0000]"
  },
};

export default function Contact() {
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [allComments, setAllComments] = useState(() => {
    const saved = localStorage.getItem("portfolio_comments_v2");
    if (saved) return JSON.parse(saved);
    return [
      { 
        id: 1, 
        user: "Rashidul Haq", 
        handle: "@rashidul_", 
        date: "Feb 24, 2026", 
        text: "Thank you for visiting! If you have any questions, feel free to contact me.", 
        isAdmin: true, 
        isPinned: true,
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rashidul&backgroundColor=b6e3f4" 
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("portfolio_comments_v2", JSON.stringify(allComments));
  }, [allComments]);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactMessage) {
      alert("Please enter your name and message.");
      return;
    }

    const whatsappNumber = "8801912196464";
    const message = `*Portfolio Contact Request*%0A%0A*Name:* ${contactName}%0A*Email:* ${contactEmail || 'Not provided'}%0A*Message:* ${contactMessage}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
    
    // Clear form
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  const handlePostComment = () => {
    if (!commentName.trim() || !commentText.trim()) return;

    const newComment = {
      id: Date.now(),
      user: commentName,
      handle: commentName.toLowerCase().replace(/\s+/g, ''),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      text: commentText,
      isAdmin: false,
      isPinned: false
    };

    setAllComments([newComment, ...allComments]);
    setCommentName("");
    setCommentText("");
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ 
             backgroundImage: `linear-gradient(to right, #ffffff11 1px, transparent 1px), linear-gradient(to bottom, #ffffff11 1px, transparent 1px)`,
             backgroundSize: '30px 30px' 
           }} 
      />

      <div className="layout-container relative z-10">
        {/* Header */}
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
            Contact <span className="bg-gradient-to-r from-[#4f46e5] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent inline-block">Me</span>
          </motion.h2>
          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="text-white/40 text-base max-w-2xl mx-auto"
          >
            Have a question? Send me a message, and I'll get back to you right away.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form & Socials */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-32 h-fit">
            {/* Contact Form Card */}
            <div className="glossy-card rounded-[2.5rem] p-8 md:p-10 shadow-2xl group/card">
              <div className="reflection-line" />
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-display font-bold text-white group-hover/card:text-brand-light transition-colors">Get In Touch</h3>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-all cursor-pointer">
                  <Share2 size={18} />
                </div>
              </div>
              <p className="text-white/40 text-sm mb-8 leading-relaxed">
                Have something to discuss? Send me a message and let's talk.
              </p>

              <form onSubmit={handleSubmitContact} className="space-y-6">
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand-light transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    required
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl py-4.5 pl-14 pr-4 text-white focus:border-brand-light/40 focus:bg-white/[0.04] focus:outline-none transition-all placeholder:text-white/20 shadow-inner"
                  />
                </div>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand-light transition-colors" size={18} />
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl py-4.5 pl-14 pr-4 text-white focus:border-brand-light/40 focus:bg-white/[0.04] focus:outline-none transition-all placeholder:text-white/20 shadow-inner"
                  />
                </div>
                <div className="relative group">
                  <MessageSquare className="absolute left-5 top-6 text-white/20 group-focus-within:text-brand-light transition-colors" size={18} />
                  <textarea 
                    rows={6}
                    placeholder="Your Message"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    required
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl py-5 pl-14 pr-4 text-white focus:border-brand-light/40 focus:bg-white/[0.04] focus:outline-none transition-all placeholder:text-white/20 resize-none shadow-inner"
                  />
                </div>
                <motion.button 
                  whileHover={{ 
                    scale: 1.02, 
                    y: -4,
                    transition: { type: "spring", stiffness: 400, damping: 10 }
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 md:py-5 bg-gradient-to-r from-indigo-600 to-brand text-white font-bold rounded-2xl flex items-center justify-center gap-3 shadow-xl transition-all border border-white/10 group overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" /> <span className="relative z-10 text-sm md:text-base">Send Message</span>
                </motion.button>
              </form>
            </div>

            {/* Social Connects Card */}
            <div className="glossy-card rounded-[2.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden">
              <div className="reflection-line" />
              <div className="flex items-center gap-3 mb-8">
                <div className="h-[2px] w-8 bg-brand-light rounded-full" />
                <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Connect With Me</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PORTFOLIO_DATA.socials.map((social, i) => {
                  const Icon = ICON_MAP[social.icon as keyof typeof ICON_MAP] || Github;
                  const style = SOCIAL_STYLES[social.platform] || { bg: "bg-white/5", text: "text-white/40", shadow: "", glow: "bg-white" };
                  
                  return (
                    <a 
                      key={i}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group p-5 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-4 hover:bg-white/[0.08] hover:border-brand-light/30 transition-all duration-500 hover:-translate-y-1 shadow-lg ${style.shadow} ${social.platform === "LinkedIn" ? "md:col-span-2" : ""}`}
                    >
                      <div className={`relative w-12 h-12 rounded-xl ${style.bg} flex items-center justify-center transition-all duration-300 overflow-hidden`}>
                        {/* Glow effect on hover */}
                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity ${style.glow}`} />
                        <Icon size={24} className={`${style.text} transition-transform duration-500 group-hover:scale-110`} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-white font-bold text-base group-hover:text-white transition-colors">{social.platform === "LinkedIn" ? "Let's Connect" : social.platform}</span>
                        <span className="text-white/30 text-xs font-medium tracking-wide group-hover:text-white/50 transition-colors">{social.handle || "on " + social.platform}</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Suggestions Section */}
          <div className="lg:col-span-7 glossy-card rounded-[2.5rem] p-8 md:p-10 shadow-2xl flex flex-col h-full max-h-[1100px] group/feedback">
            <div className="reflection-line" />
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center border border-brand/20">
                  <MessageSquare size={22} className="text-brand-light" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white leading-tight">
                  Comments <span className="block text-white/30 text-sm font-normal mt-1 italic">({allComments.length} people shared thoughts)</span>
                </h3>
              </div>
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-dark overflow-hidden ring-2 ring-white/5">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} alt="User" />
                  </div>
                ))}
              </div>
            </div>

            {/* Comment Form */}
            <div className="space-y-6 mb-12 bg-white/[0.02] p-8 rounded-[2rem] border border-white/5">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-white/30 tracking-[0.2em] ml-1">Name <span className="text-brand-light">*</span></label>
                <input 
                  type="text" 
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-5 py-4.5 text-white focus:border-brand-light/40 focus:bg-white/[0.04] focus:outline-none transition-all placeholder:text-white/10"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-white/30 tracking-[0.2em] ml-1">Comment <span className="text-brand-light">*</span></label>
                <textarea 
                  rows={4}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-5 py-4.5 text-white focus:border-brand-light/40 focus:bg-white/[0.04] focus:outline-none transition-all placeholder:text-white/10 resize-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-white/30 tracking-[0.2em] ml-1 text-white/10">Photo (Optional)</label>
                <div className="border border-dashed border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 opacity-50 grayscale">
                  <ImagePlus size={20} className="text-white/20" />
                  <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest">Upload Disabled</span>
                </div>
              </div>
              <motion.button 
                onClick={handlePostComment}
                whileHover={{ 
                  scale: 1.02, 
                  y: -4,
                  transition: { type: "spring", stiffness: 400, damping: 10 }
                }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 md:py-5 bg-gradient-to-r from-indigo-600 to-[#7c3aed] text-white font-bold rounded-2xl flex items-center justify-center gap-3 shadow-xl transition-all border border-white/10 group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" /> <span className="relative z-10 text-sm md:text-base">Post Comment</span>
              </motion.button>
            </div>

            {/* Comments List */}
            <div className="flex-grow overflow-y-auto pr-4 space-y-6 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {allComments.map((item, i) => (
                  <motion.div 
                    key={item.id} 
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ scale: 1.01, x: 5 }}
                    className={`p-6 rounded-3xl border border-white/5 transition-all ${item.isAdmin ? 'bg-indigo-600/5 border-indigo-500/20' : 'bg-white/5'}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 border border-white/10 ring-2 ring-white/5 shadow-inner">
                          <img 
                            src={item.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${item.handle || item.user}`} 
                            alt={item.user} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-bold text-sm tracking-wide">{item.user}</span>
                            {item.isAdmin && (
                              <span className="px-2 py-0.5 bg-[#7c3aed] text-[8px] font-bold uppercase rounded-md text-white tracking-widest leading-none shadow-sm">Admin</span>
                            )}
                          </div>
                          <span className="text-white/20 text-[10px] uppercase font-bold tracking-widest">{item.date}</span>
                        </div>
                      </div>
                      {item.isPinned && (
                        <div className="flex items-center gap-1.5 text-indigo-400 text-[10px] font-bold uppercase tracking-widest bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                          <Pin size={12} className="rotate-45" /> Pinned
                        </div>
                      )}
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed font-medium">
                      {item.text}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brand/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 blur-[120px] rounded-full pointer-events-none translate-x-1/2" />
    </section>
  );
}
