"use client";

import OrderButton from "@/components/ui/OrderButton";
import { motion } from "framer-motion";
import { Star, Sparkles, GraduationCap, ShieldCheck, CheckCircle2 } from "lucide-react";

const plans = [
  {
    title: "PowerPoint Presentations (PPT)",
    startingPrice: "€20",
    popular: true,
    tiers: [
      { name: "1–15 pages", price: "€20" },
      { name: "16–20 pages", price: "€25" },
      { name: "21–30 pages", price: "€35" },
    ],
  },
  {
    title: "University Assignments (PDF/Word)",
    startingPrice: "€35",
    popular: true,
    tiers: [
      { name: "Up to 30 pages", price: "€35" },
      { name: "31–50 pages", price: "€45" },
      { name: "41–60 pages", price: "€99" },
    ],
  },
  {
    title: "Project Reports",
    startingPrice: "€79",
    popular: false,
    tiers: [
      { name: "Up to 30 pages", price: "€79" },
      { name: "31–50 pages", price: "€129" },
      { name: "51–80 pages", price: "€199" },
    ],
  },
  {
    title: "Research Presentations",
    startingPrice: "€49",
    popular: false,
    tiers: [
      { name: "Up to 20 slides", price: "€49" },
      { name: "21–40 slides", price: "€79" },
      { name: "41–60 slides", price: "€119" },
    ],
  },
  {
    title: "Poster Presentation",
    startingPrice: "€29",
    popular: false,
    tiers: [
      { name: "Standard", price: "€29" },
      { name: "Premium", price: "€49" },
    ],
  },
  {
    title: "Infographics & Designs",
    startingPrice: "€25",
    popular: false,
    tiers: [
      { name: "Basic", price: "€25" },
      { name: "Premium", price: "€45" },
    ],
  },
  {
    title: "Speaker Notes",
    startingPrice: "€20",
    popular: false,
    tiers: [
      { name: "Up to 20 slides", price: "€20" },
      { name: "21–30 slides", price: "€35" },
      { name: "31–50 slides", price: "€55" },
    ],
  },
];

const thesisTiers = [
  { name: "Diploma", price: "€199" },
  { name: "Bachelor (B.Tech/B.E.)", price: "€299" },
  { name: "Master (M.Tech/M.Sc.)", price: "€499" },
  { name: "PhD", price: "€999" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-[#030712] py-28 lg:py-32">
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background Glow */}
      <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-blue-600/5 blur-[150px] pointer-events-none" />
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-yellow-600/10 blur-[180px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1450px] px-6 z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            OUR SERVICES & PRICING
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Professional Academic
            <span className="text-blue-500"> Solutions</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            High-quality, well-researched, and plagiarism-free assignments, presentations, and thesis reports for students worldwide.
          </p>
        </motion.div>

        {/* Pricing Cards Grid (Standard Services + 1 Guarantee Card) */}
        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Loop through the 7 Pricing Plans */}
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`group relative overflow-hidden rounded-[24px] border p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 flex flex-col ${
                plan.popular
                  ? "border-blue-500 bg-gradient-to-b from-blue-950/40 to-slate-900 shadow-[0_25px_70px_rgba(37,99,235,.20)]"
                  : "border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/80 hover:border-blue-500"
              }`}
            >
              <div className="absolute inset-0 rounded-[24px] border border-transparent transition-all duration-500 group-hover:border-blue-500/40 pointer-events-none" />
              <div className="absolute -left-44 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100 pointer-events-none" />

              <div className="relative z-10 flex-1">
                {plan.popular && (
                  <span className="absolute right-0 top-0 flex items-center gap-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-900 shadow-lg">
                    <Sparkles size={12} />
                    Popular
                  </span>
                )}

                <h3 className="text-xl font-bold leading-tight text-white transition-all duration-300 group-hover:text-blue-400 pr-10">
                  {plan.title}
                </h3>

                <div className="mt-6 mb-8 border-b border-slate-800/80 pb-6">
                  <p className="text-sm text-slate-400 mb-1">Starting From</p>
                  <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-4xl font-black text-transparent">
                    {plan.startingPrice}
                  </span>
                </div>

                {/* Tiers List */}
                <div className="space-y-4 mb-8">
                  {plan.tiers.map((tier) => (
                    <div key={tier.name} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-300">{tier.name}</span>
                      <span className="rounded-lg bg-slate-800/80 px-3 py-1 text-sm font-bold text-white border border-slate-700">
                        {tier.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Button */}
              <OrderButton
                service={plan.title}
                startingPrice={plan.startingPrice}
                tiers={plan.tiers}
                className={`mt-auto flex w-full items-center justify-center rounded-xl py-3 text-sm font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white hover:scale-[1.02] hover:shadow-[0_15px_30px_rgba(37,99,235,.30)]"
                    : "border border-slate-700 bg-slate-900/50 text-white hover:border-blue-500 hover:bg-slate-800 hover:scale-[1.02]"
                }`}
              />
            </motion.div>
          ))}

          {/* 8th Slot: Trust & Guarantee Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="group relative overflow-hidden rounded-[24px] border border-emerald-500/30 bg-gradient-to-b from-emerald-950/20 to-slate-900 p-8 backdrop-blur-xl flex flex-col justify-between"
          >
            <div className="absolute inset-0 rounded-[24px] border border-transparent transition-all duration-500 group-hover:border-emerald-500/50 pointer-events-none" />
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-500/10 blur-[50px] pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6 border-b border-emerald-500/20 pb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold leading-tight text-white">
                    Our Guarantee
                  </h3>
                  <p className="text-xs font-medium text-emerald-400 mt-1 uppercase tracking-wider">Why Choose Us?</p>
                </div>
              </div>

              <ul className="space-y-4 mb-6">
                {[
                  "100% Original & Human Written",
                  "Zero AI & Plagiarism-Free",
                  "Strict On-Time Delivery",
                  "Unlimited Free Revisions",
                  "100% Privacy & Confidentiality"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-auto rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-center">
              <p className="text-xs font-medium text-emerald-300">
                Your grades are safe with us. We ensure top-tier academic standards in every project.
              </p>
            </div>
          </motion.div>

        </div>

        {/* ======================================================== */}
        {/* PREMIUM THESIS SERVICES BLOCK */}
        {/* ======================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-8 relative overflow-hidden rounded-[32px] border border-yellow-500/30 bg-gradient-to-br from-slate-900 via-[#0a0f1c] to-slate-950 p-8 md:p-12 shadow-[0_25px_70px_rgba(234,179,8,.10)] flex flex-col md:flex-row items-center gap-10"
        >
          {/* Animated Glow inside Thesis Card */}
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none" />
          <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />

          {/* Left Side: Thesis Title & Info */}
          <div className="w-full md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left relative z-10">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-400 mb-6">
              <GraduationCap size={40} />
            </div>
            <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600 mb-4 tracking-tight">
              THESIS SERVICES
            </h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Comprehensive research, drafting, and formatting support for your final year degree projects.
            </p>
            
            <OrderButton
              service="Thesis Services"
              startingPrice="€199"
              tiers={thesisTiers}
              className="w-full sm:w-auto bg-gradient-to-r from-yellow-500 to-orange-500 text-slate-950 hover:scale-[1.02] hover:shadow-[0_15px_30px_rgba(234,179,8,.30)] flex items-center justify-center rounded-xl py-4 px-8 text-sm font-bold transition-all duration-300"
            />
          </div>

          {/* Right Side: Thesis Pricing Tiers */}
          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10 border-t md:border-t-0 md:border-l border-slate-700/50 pt-8 md:pt-0 md:pl-10">
            {thesisTiers.map((tier, idx) => (
              <motion.div 
                key={tier.name}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (idx * 0.1), duration: 0.5 }}
                className="flex items-center justify-between p-5 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:border-yellow-500/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <GraduationCap size={18} className="text-yellow-500/70" />
                  <span className="text-base font-semibold text-slate-200">{tier.name}</span>
                </div>
                <span className="rounded-xl bg-slate-950 px-4 py-2 text-lg font-black text-white border border-slate-800 shadow-inner">
                  {tier.price}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}