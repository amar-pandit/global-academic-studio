"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock3,
  GraduationCap,
  Headphones,
  BadgeCheck,
  Wallet,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "100% Original Work",
    desc: "Plagiarism-free academic content with quality assurance.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    desc: "Every project is delivered before the deadline.",
  },
  {
    icon: GraduationCap,
    title: "Expert Team",
    desc: "Qualified professionals with years of experience.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Friendly customer support whenever you need help.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    desc: "Premium quality services at budget-friendly prices.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Worldwide",
    desc: "Students and businesses from many countries trust us.",
  },
];

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-[#030712] py-24 lg:py-32">
      {/* Premium Background Glow Effects (Matching the Pricing Section) */}
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/5 blur-[150px] pointer-events-none" />
      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm font-semibold tracking-wider text-blue-400 uppercase">
            Why Choose Us
          </span>
          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Why Global Academic <span className="text-blue-500">Studio?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            We focus on premium quality, absolute reliability, and client satisfaction in every academic project we deliver.
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative overflow-hidden rounded-[24px] border border-slate-800 bg-[#0B1120] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_20px_40px_rgba(37,99,235,0.1)]"
              >
                {/* Hover Glow Inside Card */}
                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-blue-500/10 blur-[50px] transition-all duration-500 group-hover:bg-cyan-500/20" />

                {/* Icon Box */}
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 shadow-inner">
                  <Icon className="text-cyan-400 transition-transform duration-500 group-hover:scale-110" size={30} />
                </div>

                {/* Content */}
                <h3 className="mb-3 text-xl font-bold text-white transition-colors duration-300 group-hover:text-blue-400">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}