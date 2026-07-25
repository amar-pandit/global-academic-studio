// app/components/pricing/Pricing.tsx
"use client";

import OrderButton from "@/components/ui/OrderButton";
import { motion } from "framer-motion";
import { Check, Star, Sparkles, Mic, Gift, MessageCircle } from "lucide-react";

const plans = [
  {
    title: "PowerPoint (PPT)",
    startingPrice: "€20",
    popular: true,
    tiers: [
      { name: "1–15 pages", price: "€20" },
      { name: "16–20 pages", price: "€25" },
      { name: "21–30 pages", price: "€35" },
    ],
  },
  {
    title: "Assignments (PDF/Word)",
    startingPrice: "€30",
    popular: false,
    tiers: [
      { name: "Up to 30 pages", price: "€30" },
      { name: "31–50 pages", price: "€45" },
    ],
  },
  {
    title: "Project Reports",
    startingPrice: "€35",
    popular: true,
    tiers: [
      { name: "Up to 30 pages", price: "€35" },
      { name: "31–50 pages", price: "€50" },
    ],
  },
  {
    title: "Research Presentations",
    startingPrice: "€30",
    popular: false,
    tiers: [
      { name: "Up to 20 slides", price: "€30" },
      { name: "21–40 slides", price: "€45" },
    ],
  },
  {
    title: "Seminar & Viva PPTs",
    startingPrice: "€25",
    popular: false,
    tiers: [
      { name: "Up to 20 slides", price: "€25" },
      { name: "21–30 slides", price: "€35" },
    ],
  },
  {
    title: "Poster Presentations",
    startingPrice: "€15",
    popular: false,
    tiers: [
      { name: "Per Poster", price: "€15" },
    ],
  },
  {
    title: "Infographics & Designs",
    startingPrice: "€10",
    popular: false,
    tiers: [
      { name: "Per Design", price: "€10" },
    ],
  },
  {
    title: "Speaker Notes",
    startingPrice: "€10",
    popular: false,
    tiers: [
      { name: "Up to 20 slides", price: "€10" },
      { name: "21–30 slides", price: "€15" },
    ],
  },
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
      <div className="absolute bottom-0 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px] pointer-events-none" />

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
            High-quality, well-researched, and plagiarism-free assignments and presentations for students worldwide.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
              {/* FIX: ADDED pointer-events-none TO PREVENT BLOCKING CLICKS */}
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

              {/* Order Button (Always at bottom) */}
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
        </div>
      </div>
    </section>
  );
}