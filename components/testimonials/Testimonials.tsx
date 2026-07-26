"use client";

import { motion } from "framer-motion";
import { Star, Quote, Sparkles } from "lucide-react";

const testimonials = [
  {
    name: "John Carter",
    country: "🇺🇸 USA",
    service: "Research Thesis",
    rating: 5,
    review:
      "Excellent service! My thesis was delivered before the deadline with outstanding quality and zero plagiarism.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emma Wilson",
    country: "🇬🇧 UK",
    service: "Assignment",
    rating: 5,
    review:
      "Highly professional team. Communication was smooth and the assignment exceeded my expectations.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Rahul Sharma",
    country: "🇮🇳 India",
    service: "Programming",
    rating: 5,
    review:
      "They built my project exactly as requested. Clean code, proper documentation, and great support.",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    name: "Sophia Brown",
    country: "🇨🇦 Canada",
    service: "Web Development",
    rating: 5,
    review:
      "Amazing design quality. The website looks modern, responsive, and performs perfectly.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Daniel Kim",
    country: "🇰🇷 Korea",
    service: "Research Paper",
    rating: 5,
    review:
      "Very reliable service. The research paper was well-written and properly referenced.",
    avatar: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Aarav Singh",
    country: "🇳🇵 Nepal",
    service: "Dissertation",
    rating: 5,
    review:
      "Fast delivery, professional writing, and excellent customer support throughout the project.",
    avatar: "https://randomuser.me/api/portraits/men/86.jpg",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#030712] py-32 lg:py-36"
    >
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background Glows */}
      <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-cyan-500/5 blur-[150px]" />
      <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-blue-600/5 blur-[150px]" />
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />
      <div className="absolute bottom-0 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

      {/* Floating Particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + i * 0.2,
            delay: i * 0.3,
          }}
          className="absolute h-2 w-2 rounded-full bg-blue-400"
          style={{
            left: `${10 + i * 8}%`,
            top: `${20 + (i % 5) * 15}%`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-[1450px] px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            TESTIMONIALS
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            What Our
            <span className="text-blue-400"> Students Say</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            Trusted by students and professionals worldwide for assignments,
            research, programming, and web development.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 grid gap-6 rounded-[32px] border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-xl md:grid-cols-4"
        >
          <div className="text-center">
            <h3 className="text-5xl font-black text-blue-400">4.9/5</h3>
            <p className="mt-2 text-slate-400">Average Rating</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-black text-blue-400">5000+</h3>
            <p className="mt-2 text-slate-400">Happy Students</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-black text-blue-400">25+</h3>
            <p className="mt-2 text-slate-400">Countries</p>
          </div>

          <div className="text-center">
            <h3 className="text-5xl font-black text-blue-400">99%</h3>
            <p className="mt-2 text-slate-400">Success Rate</p>
          </div>
        </motion.div>

        {/* Features Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 flex flex-wrap items-center justify-center gap-5"
        >
          {[
            "100% Genuine Reviews",
            "Trusted Worldwide",
            "24/7 Customer Support",
            "Premium Quality Service",
          ].map((item) => (
            <div
              key={item}
              className="rounded-full border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm text-slate-300 backdrop-blur-xl"
            >
              <Sparkles size={16} className="mr-2 inline text-blue-400" />
              {item}
            </div>
          ))}
        </motion.div>

        {/* Review Cards Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              tabIndex={0}
              role="article"
              className="group relative overflow-hidden rounded-[32px] border border-slate-800 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-950 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-4 hover:scale-[1.02] hover:border-blue-500 hover:shadow-[0_25px_80px_rgba(37,99,235,.18)] focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              {/* Animated Border */}
              <div className="pointer-events-none absolute inset-0 rounded-[30px] border border-transparent transition-all duration-500 group-hover:border-blue-500/40" />

              {/* Glass Reflection */}
              <div className="absolute -left-44 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />

              {/* Mouse Glow */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
              </div>

              {index === 0 && (
                <div className="mb-5 inline-flex items-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                  ⭐ Featured Review
                </div>
              )}

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                <Quote size={26} className="text-blue-400" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1">
                {[...Array(item.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400 transition-transform duration-300 group-hover:scale-110"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="mt-6 text-[16px] leading-8 text-slate-300 italic relative z-10">
                "{item.review}"
              </p>

              {/* User Details with Real Profile Picture (DP) */}
              <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6 relative z-10">
                <div>
                  <h3 className="text-xl font-bold text-white">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.country}</p>
                  <p className="mt-2 text-blue-400">{item.service}</p>
                </div>
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-blue-500/40 shadow-lg">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Block */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mt-24 rounded-[32px] border border-slate-800 bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 p-12 text-center relative z-10"
        >
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Join Thousands of
            <span className="text-blue-400"> Happy Students</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            Experience premium academic writing, research, programming and web
            development services trusted by students from more than 25 countries.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(37,99,235,.35)]"
            >
              Start Your Project
            </a>

            <a
              href="#portfolio"
              className="rounded-full border border-slate-700 bg-slate-900 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-blue-500 hover:bg-slate-800"
            >
              View Portfolio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}