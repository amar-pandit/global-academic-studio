"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  ArrowRight, Globe2, Star, CheckCircle2, 
  Sparkles, ChevronRight, Play, Shield, 
  Zap, Clock, Award, MessageCircle
} from "lucide-react";

// ==========================================
// DATA ARRAYS
// ==========================================
const AVATARS = [
  "https://randomuser.me/api/portraits/women/44.jpg",
  "https://randomuser.me/api/portraits/men/32.jpg",
  "https://randomuser.me/api/portraits/women/68.jpg",
  "https://randomuser.me/api/portraits/men/46.jpg",
];

const TRUSTED_BY = [
  "Stanford University", "Harvard Business School", "MIT", 
  "Oxford University", "Cambridge", "University of Toronto",
  "National University of Singapore", "ETH Zurich"
];

const FEATURES = [
  { icon: Shield, text: "100% Original Content" },
  { icon: Zap, text: "Lightning Fast Delivery" },
  { icon: Clock, text: "24/7 Premium Support" },
  { icon: Award, text: "Unlimited Revisions" },
];

// ==========================================
// SUB-COMPONENTS
// ==========================================

const HeroBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    <div
      className="absolute inset-0 opacity-[0.02]"
      style={{
        backgroundImage: `
          linear-gradient(#ffffff 1px, transparent 1px),
          linear-gradient(90deg, #ffffff 1px, transparent 1px)
        `,
        backgroundSize: "64px 64px",
        maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/10 via-[#030712]/80 to-[#030712]" />

    <motion.div 
      animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute -top-[20%] -left-[10%] h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[150px]" 
    />
    <motion.div 
      animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      className="absolute top-[10%] right-[0%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px]" 
    />
  </div>
);

const TopBanner = () => (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="mb-10 flex w-full justify-center lg:justify-start"
  >
    <div className="group relative flex cursor-pointer items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 py-1.5 pl-4 pr-2 transition-all hover:bg-blue-500/20">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500">
        <Sparkles size={12} className="text-white" />
      </span>
      <span className="text-sm font-medium text-blue-200">Announcing AI-Powered Formatting Tools</span>
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/20 transition-transform group-hover:translate-x-1">
        <ChevronRight size={14} className="text-blue-300" />
      </span>
    </div>
  </motion.div>
);

const InfiniteMarquee = () => (
  <div className="relative mt-12 md:mt-24 flex w-full flex-col items-center justify-center overflow-hidden border-t border-white/[0.05] bg-black/20 py-10 backdrop-blur-sm z-20">
    <p className="mb-6 text-sm font-semibold tracking-widest text-slate-500 uppercase text-center">Trusted by students from</p>
    <div className="flex w-full whitespace-nowrap mask-image-fade">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        className="flex gap-16 pr-16"
      >
        {[...TRUSTED_BY, ...TRUSTED_BY].map((university, idx) => (
          <span key={idx} className="text-xl font-bold text-slate-700 transition-colors hover:text-slate-500">
            {university}
          </span>
        ))}
      </motion.div>
    </div>
    <style jsx>{`
      .mask-image-fade {
        mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
      }
    `}</style>
  </div>
);

// ==========================================
// MAIN EXPORT COMPONENT
// ==========================================
export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Use framer-motion transform for Parallax
  const px1 = useTransform(springX, [0, 1920], [15, -15]);
  const py1 = useTransform(springY, [0, 1080], [15, -15]);
  
  const px2 = useTransform(springX, [0, 1920], [-20, 20]);
  const py2 = useTransform(springY, [0, 1080], [-20, 20]);
  
  const px3 = useTransform(springX, [0, 1920], [25, -25]);
  const py3 = useTransform(springY, [0, 1080], [25, -25]);
  
  const px4 = useTransform(springX, [0, 1920], [-15, 15]);
  const py4 = useTransform(springY, [0, 1080], [-15, 15]);

  // Handler for "How it Works" scroll action
  const scrollToPricing = () => {
    const pricingSection = document.getElementById("pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen bg-[#030712] pt-32 font-sans overflow-hidden">
      
      <HeroBackground />

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-6 lg:flex-row lg:px-12 pb-10 md:pb-20">
        
        {/* LEFT COLUMN: Typography & Actions */}
        <div className="w-full lg:w-[55%] flex flex-col items-center text-center lg:items-start lg:text-left pt-6 md:pt-10">
          
          <TopBanner />

          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-white md:text-6xl lg:text-[76px]"
            >
              Professional <br />
              <span className="relative inline-block">
                Academic Solutions
                <span className="absolute -bottom-2 left-0 h-3 w-full bg-blue-600/30 blur-sm rounded-full -z-10" />
              </span>
              <br />
              for <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">Students Worldwide</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 md:mt-8 max-w-2xl text-base md:text-lg leading-relaxed text-slate-400 font-medium"
          >
            Elevate your academic journey with expert-crafted presentations, research papers, 
            thesis, and programming projects. Delivered with 100% original content and absolute confidentiality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full sm:w-auto"
          >
            {/* WORKING BUTTON 1: Scrolls to Pricing / Services */}
            <Link
              href="#pricing"
              className="group relative flex w-full sm:w-auto items-center justify-center overflow-hidden rounded-full bg-white px-8 py-4 font-bold text-[#030712] transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-100 to-cyan-100 opacity-0 transition-opacity group-hover:opacity-100" />
              <span className="relative flex items-center gap-2">
                Order Your Project
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            {/* WORKING BUTTON 2: Smooth scrolls to pricing section */}
            <button 
              type="button"
              onClick={scrollToPricing}
              className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10 cursor-pointer"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-white/20">
                <Play size={14} className="ml-0.5 text-cyan-300" fill="currentColor" />
              </div>
              How it Works
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-10 md:mt-14 flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 pt-6 md:pt-8 border-t border-white/[0.05]"
          >
            {FEATURES.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs md:text-sm font-medium text-slate-300">
                <feat.icon size={16} className="text-blue-400 shrink-0" />
                <span>{feat.text}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Graphics & Mobile Friendly Cards */}
        <div className="w-full lg:w-[45%] mt-16 lg:mt-0 relative flex flex-col justify-center items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative w-full max-w-[500px] xl:max-w-[700px] flex justify-center"
          >
            {/* The Main High-Res Image */}
            <motion.img
              src="/images/hero/hero.png"
              alt="Global Academic Studio Dashboard"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative z-20 w-[90%] md:w-full drop-shadow-[0_40px_80px_rgba(0,0,0,0.8)] filter contrast-125"
            />

            {/* --- DESKTOP FLOATING CARDS (Hidden on Mobile) --- */}
            <div className="hidden md:block">
              <motion.div
                style={{ x: px1, y: py1 }}
                className="absolute z-30 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#030712]/70 px-5 py-3 backdrop-blur-2xl shadow-xl -left-20 top-[15%]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
                  <CheckCircle2 size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white tracking-tight">5,200+</span>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Projects Completed</span>
                </div>
              </motion.div>

              <motion.div
                style={{ x: px2, y: py2 }}
                className="absolute z-30 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#030712]/70 px-5 py-3 backdrop-blur-2xl shadow-xl -right-16 top-[40%]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                  <Globe2 size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white tracking-tight">25+</span>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Countries Served</span>
                </div>
              </motion.div>

              <motion.div
                style={{ x: px3, y: py3 }}
                className="absolute z-30 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#030712]/70 px-5 py-3 backdrop-blur-2xl shadow-xl -left-12 bottom-[25%]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                  <Shield size={22} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold text-white tracking-tight">100%</span>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Plagiarism Free</span>
                </div>
              </motion.div>

              <motion.div
                style={{ x: px4, y: py4 }}
                className="absolute z-30 flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-[#030712]/60 px-6 py-4 backdrop-blur-2xl shadow-xl -right-24 bottom-[10%]"
              >
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 mb-1">
                    <Star size={16} className="text-yellow-400" fill="currentColor" />
                    <span className="text-xl font-bold text-white leading-none">4.9/5</span>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-400 uppercase">Client Rating</span>
                  <div className="flex -space-x-3 mt-3">
                    {AVATARS.map((imgUrl, i) => (
                      <div key={i} className="h-8 w-8 rounded-full border-2 border-[#0a0f1c] bg-slate-800 relative overflow-hidden">
                        <img src={imgUrl} alt="User" className="h-full w-full object-cover" />
                      </div>
                    ))}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0a0f1c] bg-slate-800 text-[10px] font-bold text-white z-10">
                      2k+
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* --- MOBILE STATS GRID (Hidden on Desktop) --- */}
          <div className="grid grid-cols-2 gap-3 mt-10 w-full px-2 md:hidden relative z-30">
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#030712]/80 p-4 backdrop-blur-md">
              <CheckCircle2 size={24} className="text-blue-400 mb-2" />
              <span className="text-xl font-bold text-white">5,200+</span>
              <span className="text-[10px] text-slate-400 uppercase text-center mt-1">Projects</span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#030712]/80 p-4 backdrop-blur-md">
              <Globe2 size={24} className="text-cyan-400 mb-2" />
              <span className="text-xl font-bold text-white">25+</span>
              <span className="text-[10px] text-slate-400 uppercase text-center mt-1">Countries</span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#030712]/80 p-4 backdrop-blur-md">
              <Shield size={24} className="text-emerald-400 mb-2" />
              <span className="text-xl font-bold text-white">100%</span>
              <span className="text-[10px] text-slate-400 uppercase text-center mt-1">Original</span>
            </div>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#030712]/80 p-4 backdrop-blur-md">
              <Star size={24} className="text-yellow-400 mb-2" fill="currentColor" />
              <span className="text-xl font-bold text-white">4.9/5</span>
              <span className="text-[10px] text-slate-400 uppercase text-center mt-1">Rating</span>
            </div>
          </div>

        </div>
      </div>

      <InfiniteMarquee />

      <motion.a
        href="https://wa.me/917305109921"
        target="_blank"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.5)] lg:hidden"
      >
        <MessageCircle size={28} />
      </motion.a>

    </section>
  );
}