"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  GraduationCap,
  Code2,
  Presentation,
  Globe,
  Laptop,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

// Updated services array with detailed features instead of prices
const services = [
  {
    icon: GraduationCap,
    title: "Assignment Writing",
    desc: "Professional assignments with plagiarism-free content.",
    details: [
      "Custom Formatting (APA, MLA, Harvard)",
      "Free Turnitin Similarity Report",
      "Subject-Matter Expert Writers",
    ],
  },
  {
    icon: FileText,
    title: "Thesis Writing",
    desc: "Complete thesis writing and editing by experts.",
    details: [
      "Chapter-wise Drafting & Delivery",
      "Data Analysis (SPSS, Python, R)",
      "Unlimited Revisions & Formatting",
    ],
  },
  {
    icon: Presentation,
    title: "Presentation Design",
    desc: "Modern PowerPoint presentations with animations.",
    details: [
      "Custom Premium Infographics",
      "Detailed Speaker Notes",
      "Corporate & Academic Templates",
    ],
  },
  {
    icon: Code2,
    title: "Programming Projects",
    desc: "Python, Java, C++, Web Development & AI Projects.",
    details: [
      "Clean & Documented Source Code",
      "Step-by-Step Setup Guide",
      "Live Code Explanation Video",
    ],
  },
  {
    icon: Globe,
    title: "Research Paper",
    desc: "IEEE, ACM and journal-ready research papers.",
    details: [
      "Targeted Journal Formatting",
      "Comprehensive Literature Review",
      "Peer-Review Ready Structure",
    ],
  },
  {
    icon: Laptop,
    title: "Website Development",
    desc: "Responsive business websites and portfolios.",
    details: [
      "SEO Optimized & Mobile Responsive",
      "Modern UI/UX (Glassmorphism, etc.)",
      "Custom Admin Panel (CMS)",
    ],
  },
];

export default function Services() {
  // State to track which card is currently expanded
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleDetails = (index: number) => {
    // If the clicked card is already open, close it. Otherwise, open the clicked one.
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#030712] py-24"
    >
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background Glow */}
      <div className="absolute -left-20 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />
      <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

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
            duration: 3 + i,
            delay: i * 0.4,
          }}
          className="absolute h-2 w-2 rounded-full bg-blue-400"
          style={{
            left: `${10 + i * 8}%`,
            top: `${15 + (i % 4) * 20}%`,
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
            OUR SERVICES
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Professional Academic
            <span className="text-blue-500"> Services</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            We help students worldwide with assignments, thesis writing,
            research papers, programming, presentations and web development.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.6,
                }}
                className="group relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-8 backdrop-blur-xl transition-all duration-500 hover:border-blue-500 hover:shadow-[0_25px_60px_rgba(37,99,235,.25)]"
              >
                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl border border-transparent transition-all duration-500 group-hover:border-blue-500/40" />

                {/* Mouse Glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
                </div>

                {/* Shine Effect */}
                <div className="absolute -left-44 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100 pointer-events-none" />

                {/* Popular Badge */}
                {index === 0 && (
                  <span className="absolute left-5 top-5 flex items-center gap-1 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400">
                    <Sparkles size={14} />
                    Popular
                  </span>
                )}

                {/* Icon */}
                <motion.div
                  whileHover={{
                    rotate: 12,
                    scale: 1.15,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 250,
                  }}
                  className={`mt-6 flex h-16 w-16 items-center justify-center rounded-2xl border ${
                    isExpanded ? "border-blue-400 bg-blue-500/30" : "border-blue-500/20 bg-gradient-to-br from-blue-600/20 to-cyan-500/20"
                  } text-blue-400 transition-colors duration-300`}
                >
                  <Icon size={30} />
                </motion.div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold tracking-tight text-white transition-all duration-300 group-hover:text-blue-400">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-3 leading-7 text-slate-400">
                  {service.desc}
                </p>

                {/* Expandable Details Section */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 border-t border-slate-800/60">
                        <ul className="space-y-3 mt-4">
                          {service.details.map((detail, idx) => (
                            <motion.li
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.1 }}
                              key={idx}
                              className="flex items-start gap-3 text-sm text-slate-300"
                            >
                              <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                              <span className="leading-snug">{detail}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Learn More Toggle Button */}
                <button
                  onClick={() => toggleDetails(index)}
                  className="relative z-10 mt-8 inline-flex items-center font-semibold text-blue-400 transition-all duration-300 hover:text-blue-300 focus:outline-none"
                >
                  {isExpanded ? "Show Less" : "Learn More"}
                  <ArrowRight
                    size={18}
                    className={`ml-2 transition-transform duration-300 ${
                      isExpanded ? "rotate-90" : "group-hover:translate-x-2"
                    }`}
                  />
                </button>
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
              number: "98%",
              label: "Success Rate",
            },
            {
              number: "25+",
              label: "Countries",
            },
            {
              number: "24/7",
              label: "Support",
            },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <h3 className="text-4xl font-black text-blue-400">
                {item.number}
              </h3>
              <p className="mt-2 text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Final CTA */}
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
            duration: 0.7,
          }}
          className="mt-24 overflow-hidden rounded-[32px] border border-slate-800 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-12 text-center"
        >
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Ready To Boost
            <span className="text-blue-400"> Your Academic Success?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            Contact our experts today and get high-quality assignments, thesis
            writing, programming, research papers and web development services.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(37,99,235,.35)]"
            >
              Get Free Consultation
            </a>

            <a
              href="#pricing"
              className="rounded-full border border-slate-700 px-8 py-4 font-semibold text-white transition hover:border-blue-500 hover:bg-slate-800"
            >
              View Pricing
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}