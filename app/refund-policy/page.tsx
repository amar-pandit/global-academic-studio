"use client";

import { motion } from "framer-motion";
import { RefreshCcw, AlertTriangle, Headset, CheckCircle2, XCircle, Mail, Phone } from "lucide-react";

export default function RefundPolicy() {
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
            Refund <span className="text-blue-400">Policy</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Since our services are digital and customized, refunds are handled on a case-by-case basis. Your satisfaction is important to us.
          </p>
        </motion.div>

        {/* Policy Content */}
        <div className="mt-16 space-y-8">
          
          {/* Section 1: Eligible Refunds */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[24px] border border-slate-800/50 bg-slate-950/40 p-8 md:p-10 transition-all duration-300 hover:border-cyan-500/30"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <RefreshCcw size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white">Eligible Refunds</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-1">
              {[
                "Project not delivered as agreed.",
                "Duplicate payment.",
                "Service cannot be provided after payment."
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={20} className="text-cyan-500 shrink-0" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 2: Non-Refundable Cases */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-[24px] border border-slate-800/50 bg-slate-950/40 p-8 md:p-10 transition-all duration-300 hover:border-red-500/30"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <AlertTriangle size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white">Non-Refundable Cases</h2>
            </div>
            <ul className="grid gap-4 sm:grid-cols-1">
              {[
                "Change of mind after work has started.",
                "Incorrect information provided by the client.",
                "Completed digital services already delivered."
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <XCircle size={20} className="text-red-400 shrink-0" />
                  <span className="text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Section 3: Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-[24px] border border-slate-800/50 bg-slate-950/40 p-8 md:p-10 transition-all duration-300 hover:border-blue-500/30"
          >
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Headset size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white">Contact Us for Support</h2>
            </div>
            <p className="mb-6 text-lg text-slate-300">
              If you have any questions or concerns regarding our refund policy, please reach out to us:
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-400">Email</p>
                  <a href="mailto:globalacademicstudio@gmail.com" className="font-medium text-white hover:text-blue-400 transition-colors">
                    globalacademicstudio@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/50 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/20 text-green-400">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-slate-400">WhatsApp</p>
                  <a href="https://wa.me/917305109921" target="_blank" rel="noopener noreferrer" className="font-medium text-white hover:text-green-400 transition-colors">
                    +91 73051 09921
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}