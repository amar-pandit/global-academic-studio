"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#030712] pt-36 pb-24"
    >
      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(#ffffff 1px, transparent 1px),
            linear-gradient(90deg,#ffffff 1px,transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-950/40 pointer-events-none" />

      {/* Decorative Dots */}
      <div className="absolute top-40 left-12 h-3 w-3 rounded-full bg-blue-500 opacity-70" />
      <div className="absolute right-20 top-60 h-4 w-4 rounded-full bg-cyan-400 opacity-70" />
      <div className="absolute bottom-28 right-1/3 h-3 w-3 rounded-full bg-indigo-500 opacity-70" />

      {/* Decorative Circles */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 35,
          ease: "linear",
        }}
        className="absolute top-32 right-28 h-44 w-44 rounded-full border border-blue-500/20"
      />
      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 45,
          ease: "linear",
        }}
        className="absolute bottom-28 left-24 h-72 w-72 rounded-full border border-cyan-400/10"
      />

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600/20 blur-[150px]" />
      <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[160px]" />
      <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

      {/* Container */}
      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-center gap-16 px-6 lg:flex-row lg:px-8">
        {/* LEFT */}
        <div className="w-full lg:w-1/2">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm font-medium text-blue-400 backdrop-blur-md"
          >
            🚀 Trusted by 5000+ Students Worldwide
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-8 text-5xl font-black leading-[1.1] tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            Build Your
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
              Academic Success
            </span>
            <br />
            With Experts
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-8 max-w-xl text-lg leading-8 text-slate-300"
          >
            We provide professional Assignment Writing, Thesis, Research Paper,
            Presentation, Programming, Web Development and Academic Support
            services with 100% original work, fast delivery and affordable
            pricing.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.45,
              duration: 0.7,
            }}
            className="mt-10 flex flex-wrap gap-5"
          >
            <Link
              href="#services"
              className="group inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(59,130,246,0.4)]"
            >
              Explore Services
              <ArrowRight
                size={20}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-blue-500 hover:bg-slate-800"
            >
              <Phone size={18} className="mr-2" />
              Contact Us
            </Link>
          </motion.div>

          {/* Trust Points */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-14 flex flex-wrap gap-10 border-t border-slate-800 pt-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white">5000+</h3>
              <p className="text-slate-400">Happy Students</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">25+</h3>
              <p className="text-slate-400">Countries</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">4.9★</h3>
              <p className="text-slate-400">Average Rating</p>
            </div>
          </motion.div>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />
            <a
              href="https://wa.me/9779800000000"
              target="_blank"
              className="text-green-400 hover:text-green-300 font-medium transition"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex w-full items-center justify-center lg:w-1/2">
          {/* Hero Image Part 2 */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex items-center justify-center"
          >
            {/* Background Glow */}
            <div className="absolute h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[140px]" />

            {/* Animated Background Ring */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.25, 0.45, 0.25],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute h-[520px] w-[520px] rounded-full border border-blue-500/20"
            />

            {/* Top Center Card */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute left-1/2 top-0 z-20 rounded-2xl border border-yellow-500/30 bg-slate-900/90 px-5 py-3 backdrop-blur-xl -translate-x-1/2"
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-400">★ 4.9</p>
                <p className="text-xs text-slate-400">Based on 500+ Reviews</p>
              </div>
            </motion.div>

            {/* Hero Image */}
            <motion.img
              src="/images/hero/hero.png"
              alt="Hero"
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
              }}
              className="relative z-10 w-full max-w-[720px] xl:max-w-[820px] drop-shadow-[0_30px_80px_rgba(59,130,246,0.35)]"
            />

            {/* Card 1 */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute top-10 left-0 z-20 rounded-2xl border border-slate-700 bg-slate-900/90 px-6 py-4 backdrop-blur-xl shadow-xl"
            >
              <h3 className="text-3xl font-bold text-white">5000+</h3>
              <p className="mt-1 text-sm text-slate-400">Happy Students</p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute right-0 top-36 z-20 rounded-2xl border border-slate-700 bg-slate-900/90 px-6 py-4 backdrop-blur-xl shadow-xl"
            >
              <h3 className="text-3xl font-bold text-blue-400">25+</h3>
              <p className="mt-1 text-sm text-slate-400">Countries Served</p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 6,
              }}
              className="absolute bottom-12 left-8 z-20 rounded-2xl border border-slate-700 bg-slate-900/90 px-6 py-4 backdrop-blur-xl shadow-xl"
            >
              <h3 className="text-3xl font-bold text-green-400">100%</h3>
              <p className="mt-1 text-sm text-slate-400">Original Work</p>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute bottom-0 right-10 z-20 rounded-2xl border border-slate-700 bg-slate-900/90 px-6 py-4 backdrop-blur-xl shadow-xl"
            >
              <h3 className="text-3xl font-bold text-yellow-400">4.9★</h3>
              <p className="mt-1 text-sm text-slate-400">Client Rating</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ================= Feature Strip ================= */}
      <div className="relative z-20 mt-20">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-slate-800 bg-slate-900/60 p-6 backdrop-blur-xl md:grid-cols-3 lg:grid-cols-6">
            {[
              "100% Original",
              "Fast Delivery",
              "24/7 Support",
              "Affordable Price",
              "Unlimited Revision",
              "Confidential Work",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-2 rounded-xl py-3 transition hover:bg-slate-800"
              >
                <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                <span className="text-sm font-medium text-slate-200">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}