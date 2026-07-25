"use client";

import { motion } from "framer-motion";
import { Shield, Database, Lock, CheckCircle2 } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* Background Subtle Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/5 blur-[150px]" />
      
      <div className="relative mx-auto max-w-4xl px-6 py-28 md:py-36 z-10">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            LEGAL INFORMATION
          </span>
          <h1 className="mt-6 text-4xl font-bold md:text-5xl lg:text-6xl text-white">
            Privacy <span className="text-blue-400">Policy</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            At <strong>Global Academic Studio</strong>, we value your privacy. This Privacy Policy explains how we collect, use, and protect your personal information.
          </p>
        </motion.div>

        {/* Policy Content */}
        <div className="mt-16 space-y-8">
          
          {/* Section 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[24px] border border-slate-800/50 bg-slate-950/40 p-8 md:p-10 transition-all duration-300 hover:border-blue-500/30"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Database size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white">Information We Collect</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {["Full Name", "Email Address", "Phone Number", "Project Requirements"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={18} className="text-blue-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-[24px] border border-slate-800/50 bg-slate-950/40 p-8 md:p-10 transition-all duration-300 hover:border-blue-500/30"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <Shield size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white">How We Use Your Information</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {["Provide academic services", "Communicate project updates", "Improve customer support", "Process payments securely"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={18} className="text-cyan-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-[24px] border border-slate-800/50 bg-slate-950/40 p-8 md:p-10 transition-all duration-300 hover:border-blue-500/30"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Lock size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white">Data Protection</h2>
            </div>
            <p className="leading-8 text-slate-300 text-lg">
              We employ strict security measures to safeguard your data. We never sell, rent, or share your personal information with third parties without your explicit permission, unless required by law. Your trust is our top priority.
            </p>
          </motion.div>

        </div>
      </div>
    </main>
  );
}