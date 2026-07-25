"use client";

import { motion } from "framer-motion";
import { Globe, Users, GraduationCap, ArrowUpRight } from "lucide-react";

const countries = [
  {
    code: "de",
    name: "Germany",
    students: "1200+",
  },
  {
    code: "au",
    name: "Australia",
    students: "900+",
  },
  {
    code: "us",
    name: "USA",
    students: "700+",
  },
  {
    code: "gb",
    name: "United Kingdom",
    students: "500+",
  },
  {
    code: "ca",
    name: "Canada",
    students: "450+",
  },
  {
    code: "fr",
    name: "France",
    students: "350+",
  },
];

export default function Countries() {
  return (
    <section
      id="countries"
      className="relative overflow-hidden bg-[#030712] py-36 lg:py-40"
    >
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* World Map Background - Now Sharp and Clear */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "url('/images/world-map/world-map.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "80%",
        }}
      />

      {/* Map Pins */}
      {[
        { top: "25%", left: "20%" },
        { top: "35%", left: "48%" },
        { top: "42%", left: "70%" },
        { top: "55%", left: "58%" },
      ].map((pin, index) => (
        <motion.div
          key={index}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 2 + index,
          }}
          className="absolute hidden lg:block"
          style={pin}
        >
          <div className="h-4 w-4 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,.7)]" />
        </motion.div>
      ))}

      {/* Background Glows */}
      <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-cyan-500/5 blur-[150px]" />
      <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-blue-600/5 blur-[150px]" />
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[160px]" />
      <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[160px]" />
      <div className="absolute bottom-0 left-1/2 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

      {/* Floating Particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + i * 0.3,
            delay: i * 0.2,
          }}
          className="absolute h-2 w-2 rounded-full bg-blue-400"
          style={{
            left: `${5 + i * 8}%`,
            top: `${15 + (i % 5) * 15}%`,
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
            GLOBAL PRESENCE
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Helping Students
            <span className="text-blue-400"> Worldwide</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            Our academic experts provide professional services for students
            across multiple countries with quality, reliability and timely
            delivery.
          </p>
        </motion.div>

        {/* Feature Badges - No Blur */}
        <div className="mt-14 flex flex-wrap justify-center gap-4">
          {[
            "🌍 Global Support",
            "⚡ Fast Delivery",
            "🎓 Expert Writers",
            "🛡️ Secure Payments",
            "⭐ 5000+ Happy Students",
          ].map((item) => (
            <div
              key={item}
              className="rounded-full border border-slate-800/50 bg-slate-950/40 px-5 py-3 text-sm text-slate-300"
            >
              {item}
            </div>
          ))}
        </div>

        {/* Stats - No Blur */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-800/50 bg-slate-950/40 p-8">
            <Globe className="mb-5 text-blue-400" size={40} />
            <h3 className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-5xl font-black text-transparent">
              25+
            </h3>
            <p className="mt-3 text-slate-400">Countries Served</p>
          </div>

          <div className="rounded-3xl border border-slate-800/50 bg-slate-950/40 p-8">
            <Users className="mb-5 text-blue-400" size={40} />
            <h3 className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-5xl font-black text-transparent">
              5000+
            </h3>
            <p className="mt-3 text-slate-400">Happy Students</p>
          </div>

          <div className="rounded-3xl border border-slate-800/50 bg-slate-950/40 p-8">
            <GraduationCap className="mb-5 text-blue-400" size={40} />
            <h3 className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-5xl font-black text-transparent">
              98%
            </h3>
            <p className="mt-3 text-slate-400">Success Rate</p>
          </div>
        </div>

        {/* Country Cards - No Blur, Clean Transparency */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              tabIndex={0}
              role="article"
              className="group relative overflow-hidden rounded-[30px] border border-slate-800/50 bg-slate-950/40 p-8 transition-all duration-500 hover:-translate-y-3 hover:bg-slate-900/60 hover:border-blue-500 hover:shadow-[0_25px_70px_rgba(37,99,235,.15)] focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              {/* Animated Border */}
              <div className="pointer-events-none absolute inset-0 rounded-[30px] border border-transparent transition-all duration-500 group-hover:border-blue-500/40" />

              {/* Glass Shine */}
              <div className="absolute -left-40 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />

              {/* Mouse Glow */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
              </div>

              {index === 0 && (
                <div className="mt-5 mb-5 inline-flex items-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-900">
                  ⭐ Most Active
                </div>
              )}

              {/* Country Flag Image Avatar */}
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-blue-500/30 bg-slate-800 shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 group-hover:border-blue-400">
                <img
                  src={`https://flagcdn.com/w160/${country.code}.png`}
                  alt={`${country.name} Flag`}
                  className="h-full w-full object-cover"
                />
              </div>

              <h3 className="mt-6 text-2xl font-bold tracking-tight text-white transition-all duration-300 group-hover:text-blue-400">
                {country.name}
              </h3>

              <p className="mt-3 text-blue-400 font-medium">
                {country.students} Students
              </p>

              <p className="mt-4 leading-7 text-slate-300">
                Trusted academic assistance with assignments, research,
                programming and web development.
              </p>

              <button className="mt-8 inline-flex items-center font-semibold text-blue-400 transition-all duration-300 group-hover:translate-x-2">
                Explore Country
                <ArrowUpRight
                  size={18}
                  className="ml-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA Block - No Blur */}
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
          className="mt-24 rounded-[32px] border border-slate-800/50 bg-slate-950/40 p-12 text-center relative z-10"
        >
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Trusted Across
            <span className="text-blue-400"> 25+ Countries</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            Thousands of students trust Global Academic Studio for assignments,
            thesis writing, programming, research papers and web development.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(37,99,235,.35)]"
            >
              Contact Experts
            </a>

            <a
              href="#portfolio"
              className="rounded-full border border-slate-700 bg-slate-900/50 px-8 py-4 font-semibold text-white transition hover:border-blue-500 hover:bg-slate-800"
            >
              View Portfolio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}