"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock3,
  BadgeCheck,
  Headphones,
  Globe2,
  Wallet,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "100% Original Work",
    description:
      "Every project is written from scratch with plagiarism-free content.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "Receive your assignments and projects before the deadline.",
  },
  {
    icon: BadgeCheck,
    title: "Expert Writers",
    description:
      "Our experienced professionals deliver high-quality academic work.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Our support team is available anytime to help you.",
  },
  {
    icon: Globe2,
    title: "Worldwide Service",
    description:
      "Serving students from more than 25 countries.",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description:
      "Premium academic services at student-friendly prices.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative bg-[#030712] py-24 overflow-hidden"
    >
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="absolute top-1/3 left-10 h-72 w-72 rounded-full bg-blue-600/5 blur-[140px]" />
      <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-cyan-500/5 blur-[140px]" />

      {/* Floating Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.3,
          }}
          className="absolute h-2 w-2 rounded-full bg-blue-400"
          style={{
            left: `${8 + i * 8}%`,
            top: `${15 + (i % 5) * 15}%`,
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-[1400px] px-6">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 60,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            WHY CHOOSE US
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Why Students Trust
            <span className="text-blue-500"> Global Academic Studio</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            We provide professional academic solutions with guaranteed quality,
            timely delivery, and complete customer satisfaction.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/80 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-blue-500 hover:shadow-[0_25px_60px_rgba(37,99,235,.25)]"
              >
                {/* Border Hover effect */}
                <div className="absolute inset-0 rounded-3xl border border-transparent transition-all duration-500 group-hover:border-blue-500/40" />

                {/* Mouse Glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
                </div>

                {/* Glass Reflection */}
                <div className="absolute -left-32 top-0 h-full w-20 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
                
                {/* Blue Blur */}
                <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

                <motion.div
                  whileHover={{
                    rotate: 10,
                    scale: 1.15,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                  }}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 text-blue-400 border border-blue-500/20"
                >
                  <Icon size={30} />
                </motion.div>

                <h3 className="mt-8 text-2xl font-bold tracking-tight text-white transition group-hover:text-blue-400">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-8 flex items-center text-blue-400 font-medium opacity-0 transition-all duration-300 group-hover:opacity-100">
                  Learn More
                  <ArrowRight
                    size={18}
                    className="ml-2 transition-transform group-hover:translate-x-1"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/60 p-8 backdrop-blur-xl md:grid-cols-4">
          {[
            {
              number: "5000+",
              label: "Students",
            },
            {
              number: "25+",
              label: "Countries",
            },
            {
              number: "2+",
              label: "Years Experience",
            },
            {
              number: "4.9★",
              label: "Client Rating",
            },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <motion.h3
                initial={{
                  opacity: 0,
                  scale: 0.7,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  delay: 0.2,
                  duration: 0.5,
                }}
                viewport={{
                  once: true,
                }}
                className="text-4xl font-black text-blue-400"
              >
                {item.number}
              </motion.h3>

              <p className="mt-2 text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-col items-center"
        >
          <p className="mb-6 max-w-2xl text-center text-slate-400">
            Join thousands of students who trust Global Academic Studio for
            assignments, research papers, thesis writing, presentations,
            programming and web development services.
          </p>

          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-10 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(37,99,235,.35)]"
          >
            Get Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  );
}