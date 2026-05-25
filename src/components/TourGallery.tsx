import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Camera, MapPin, Zap, Sparkles, ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function TourGallery() {
  const categories = [
    "All",
    "Dhaka",
    "My village",
    "Rangamati",
    "Cox’s Bazar",
    "Bandarban",
    "Saint Martin",
    "Kuakata",
    "Sundarbans",
    "Priofull"
  ];
  const [activeTab, setActiveTab] = useState<string>(categories[0]);

  // Lightbox and full image states
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxCategory, setLightboxCategory] = useState<string>("");

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === "Escape") {
        setSelectedImageIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedImageIndex((prev) => 
          prev !== null ? (prev + 1) % lightboxImages.length : null
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedImageIndex((prev) => 
          prev !== null ? (prev - 1 + lightboxImages.length) % lightboxImages.length : null
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex, lightboxImages]);

  // Disable body scroll when lightbox is open to preserve user's scroll position
  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImageIndex]);

  const getImageUrl = (url: string) => {
    if (!url) return "";
    if (url.includes('drive.google.com')) {
      const idMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (idMatch && idMatch[1]) {
        return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
      }
    }
    return url;
  };

  const getDisplayImages = () => {
    if (activeTab === "All") {
      // Filter categories to only those that exist in PORTFOLIO_DATA.gallery
      // and maintain the requested order
      return categories
        .filter(cat => cat !== "All" && PORTFOLIO_DATA.gallery[cat as keyof typeof PORTFOLIO_DATA.gallery])
        .map((category) => ({
          category,
          url: PORTFOLIO_DATA.gallery[category as keyof typeof PORTFOLIO_DATA.gallery][0],
          allImages: PORTFOLIO_DATA.gallery[category as keyof typeof PORTFOLIO_DATA.gallery],
          isCategoryCard: true,
          originalIndex: 0
        }));
    }
    
    const images = PORTFOLIO_DATA.gallery[activeTab as keyof typeof PORTFOLIO_DATA.gallery];
    if (!images) return [];
    
    return images.map((img, i) => ({
      category: activeTab,
      url: img,
      allImages: [img],
      isCategoryCard: false,
      id: `${activeTab}-${i}`,
      originalIndex: i
    }));
  };

  const handleCardClick = (item: any, originalIndex: number) => {
    if (activeTab === "All") {
      setActiveTab(item.category);
    } else {
      const images = PORTFOLIO_DATA.gallery[activeTab as keyof typeof PORTFOLIO_DATA.gallery] || [];
      setLightboxImages(images);
      setSelectedImageIndex(originalIndex);
      setLightboxCategory(activeTab);
    }
  };

  return (
    <section id="tour" className="py-24 relative overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/5 blur-[120px] rounded-full -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="layout-container relative z-10">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-100px" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="text-center mb-28"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
            }}
            className="relative inline-block mb-4"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
              Tour <span className="bg-gradient-to-r from-[#4f46e5] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent inline-block">Gallery</span>
            </h2>
            {/* Title Glow */}
            <div className="absolute -inset-4 bg-brand/20 blur-2xl rounded-full opacity-50 -z-10" />
          </motion.div>
          
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="flex items-center justify-center gap-3 text-white/40 text-sm md:text-base font-medium"
          >
            <Sparkles size={16} className="text-brand-light" />
            <span className="uppercase tracking-[0.25em]">Exploring the hidden gems through my lens</span>
            <Sparkles size={16} className="text-brand-light" />
          </motion.div>
        </motion.div>

        {/* High-End Navigation System */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-24">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveTab(cat)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`group relative px-8 py-3.5 transition-all duration-500 ${
                activeTab === cat 
                  ? "text-white" 
                  : "text-white/30 hover:text-white/60"
              }`}
            >
              {/* Button Text with Premium Spacing */}
              <span className="relative z-10 text-[10px] md:text-[11px] font-black uppercase tracking-[0.5em] transition-colors duration-500">
                {cat}
              </span>

              {/* Active State Pill */}
              <AnimatePresence>
                {activeTab === cat && (
                  <motion.div 
                    layoutId="gallery-premium-pill"
                    className="absolute inset-0 z-0 bg-brand/10 backdrop-blur-xl border border-brand/50 rounded-2xl shadow-[0_0_40px_rgba(99,102,241,0.25)]"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.7 }}
                  >
                    <div className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-gradient-to-r from-transparent via-brand to-transparent overflow-hidden">
                      <motion.div 
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-1/2 h-full bg-white/40 blur-sm"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Default Border Border */}
              <div className="absolute inset-0 border border-white/5 rounded-2xl group-hover:border-white/10 transition-colors" />
              
              {/* Dot Indicator for Active */}
              {activeTab === cat && (
                <motion.div 
                  layoutId="active-dot"
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand rounded-full shadow-[0_0_8px_rgba(99,102,241,1)]"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Folder Back Navigation Bar (Shows inside any folder) */}
        <AnimatePresence>
          {activeTab !== "All" && (
            <motion.div
              initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
              transition={{ duration: 0.4 }}
              className="flex items-center justify-between mb-8 px-2"
            >
              <button 
                onClick={() => setActiveTab("All")}
                className="group flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.03] hover:bg-brand/10 border border-white/5 hover:border-brand/20 text-white/60 hover:text-white transition-all duration-300 text-[11px] font-black uppercase tracking-[0.2em]"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform text-brand" />
                <span>Back to All Folders</span>
              </button>
              <span className="text-[10px] uppercase tracking-[0.34em] text-white/30 font-bold hidden sm:inline-block">
                Folder: <span className="text-brand-light font-black">{activeTab}</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 md:gap-6"
          >
            {getDisplayImages().map((item, i) => (
              <motion.div
                key={`${item.category}-${i}`}
                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: Math.min(i * 0.03, 0.3),
                  ease: "easeOut"
                }}
                whileHover={{ y: -8 }}
                onClick={() => handleCardClick(item, item.originalIndex)}
                className="group relative h-[180px] xs:h-[220px] sm:h-[260px] md:h-[290px] lg:h-[320px] xl:h-[350px] rounded-[1.25rem] md:rounded-[1.75rem] overflow-hidden cursor-pointer bg-[#0c0c0e] border border-white/5 shadow-2xl transition-all duration-700 ease-out"
              >
                {/* Premium 4-Side Animated Glow Border */}
                <div className="absolute inset-0 z-40 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
                  {/* Top Line */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-[3000ms] linear" />
                  {/* Bottom Line */}
                  <div className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand/40 to-transparent translate-x-[100%] group-hover:translate-x-[-100%] transition-transform duration-[3000ms] linear" />
                  {/* Left Line */}
                  <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-transparent via-brand/40 to-transparent translate-y-[100%] group-hover:translate-y-[-100%] transition-transform duration-[3000ms] linear" />
                  {/* Right Line */}
                  <div className="absolute bottom-0 right-0 w-[2px] h-full bg-gradient-to-b from-transparent via-brand/40 to-transparent translate-y-[100%] group-hover:translate-y-[-100%] transition-transform duration-[3000ms] linear" />
                </div>

                <SlideshowImage 
                  images={item.allImages} 
                  isCycling={activeTab === "All"} 
                  getImageUrl={getImageUrl} 
                />

                {/* Content Overlay - Elegant, Subtle & Ultra-Blured Glass */}
                <div className="absolute inset-0 z-20 flex flex-col justify-end p-3 sm:p-4 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-1000" />
                  
                  <motion.div
                    className="relative translate-y-2 group-hover:translate-y-0.5 transition-transform duration-700"
                  >
                    <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-black/10 backdrop-blur-[32px] border border-white/[0.02] rounded-lg shadow-sm">
                      <div className="flex flex-col">
                        <span className="text-[7.5px] sm:text-[8px] md:text-[8.5px] font-black uppercase tracking-[0.35em] text-white/55 group-hover:text-white/85 transition-colors duration-500">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-1 mt-0.5 opacity-30">
                          <div className="w-[3px] h-[3px] rounded-full bg-brand" />
                          <span className="text-[5px] font-black text-white uppercase tracking-[0.1em]">
                            {activeTab === "All" ? "Folder" : "Photo"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Global Caption */}
        <div className="mt-20 text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
                <div className="p-2 bg-brand/10 rounded-lg">
                  <Zap size={16} className="text-brand" />
                </div>
                <span className="text-xs md:text-sm italic font-display text-white/50 tracking-wide">
                  "Life is short and the world is wide. I better get started."
                </span>
            </div>
        </div>
      </div>

      {/* Premium Lightbox Modal */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {selectedImageIndex !== null && lightboxImages.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl p-4 selection:bg-brand"
              onClick={() => setSelectedImageIndex(null)}
            >
              {/* Elegant minimalist 'Back' button on the top-left of the overlay */}
              <button
                onClick={() => setSelectedImageIndex(null)}
                className="absolute top-6 left-6 z-50 group flex items-center gap-2 px-4 py-2 border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 rounded-xl text-white/80 hover:text-white text-[11px] font-medium uppercase tracking-wider transition-all duration-300 shadow-2xl"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                <span>Back</span>
              </button>

              {/* Top Right Collection Title Indicator */}
              <div className="absolute top-6 right-6 z-10 hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/5 backdrop-blur-md">
                <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/90">{lightboxCategory}</span>
                <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                <span className="text-[9px] font-mono text-white/40">
                  {selectedImageIndex + 1} / {lightboxImages.length}
                </span>
              </div>

              {/* Main Carousel View */}
              <div className="relative z-10 w-full max-w-5xl h-[70vh] flex items-center justify-center p-2">
                {/* Left Arrow Button */}
                {lightboxImages.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageIndex((prev) => 
                        prev !== null ? (prev - 1 + lightboxImages.length) % lightboxImages.length : null
                      );
                    }}
                    className="absolute left-2 md:-left-16 z-20 group p-4 rounded-full border border-white/10 hover:border-brand/40 bg-white/5 hover:bg-brand/10 text-white/50 hover:text-white transition-all duration-300 shadow-2xl backdrop-blur-sm"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
                  </button>
                )}

                {/* Inner Image Container with e.stopPropagation() and Scale Anim */}
                <motion.div 
                  onClick={(e) => e.stopPropagation()}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative max-w-full max-h-full overflow-hidden rounded-2xl md:rounded-[2.5rem] border border-white/10 shadow-[0_0_80px_rgba(99,102,241,0.15)] bg-black/40"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedImageIndex}
                      src={getImageUrl(lightboxImages[selectedImageIndex])}
                      alt={`${lightboxCategory} portfolio focus`}
                      initial={{ opacity: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(4px)" }}
                      transition={{ duration: 0.3 }}
                      className="max-w-full h-auto max-h-[68vh] object-contain rounded-2xl"
                      referrerPolicy="no-referrer"
                    />
                  </AnimatePresence>
                </motion.div>

                {/* Right Arrow Button */}
                {lightboxImages.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageIndex((prev) => 
                        prev !== null ? (prev + 1) % lightboxImages.length : null
                      );
                    }}
                    className="absolute right-2 md:-right-16 z-20 group p-4 rounded-full border border-white/10 hover:border-brand/40 bg-white/5 hover:bg-brand/10 text-white/50 hover:text-white transition-all duration-300 shadow-2xl backdrop-blur-sm"
                    aria-label="Next Image"
                  >
                    <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                )}
              </div>

              {/* Keyboard Guide Hotkeys Indicator */}
              <div className="absolute bottom-6 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 text-[9px] text-white/30 tracking-wider uppercase font-mono selection:bg-transparent">
                <span>Use</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">←</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">→</span>
                <span>keys to browse,</span>
                <span className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10">ESC</span>
                <span>to exit</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}

function SlideshowImage({ images, isCycling, getImageUrl }: { images: string[], isCycling: boolean, getImageUrl: (u: string) => string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isCycling || images.length <= 1) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isCycling, images.length]);

  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <AnimatePresence mode="wait">
        <motion.div
           key={images[index]}
           initial={{ opacity: 0, scale: 1.15, rotate: 1 }}
           animate={{ opacity: 1, scale: 1, rotate: 0 }}
           exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
           transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
           className="absolute inset-0 h-full w-full"
        >
          <img 
            src={getImageUrl(images[index])} 
            alt="Gallery focus" 
            className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 brightness-[0.95] group-hover:brightness-105"
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-brand/5 mix-blend-overlay group-hover:opacity-0 transition-opacity" />
    </div>
  );
}
