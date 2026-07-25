"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Minus,
  Search,
  MessageCircle,
  Mail,
  Phone,
} from "lucide-react";

const faqs = [
  {
    question: "How quickly can you deliver an assignment?",
    answer:
      "Most assignments are delivered within 24–72 hours depending on complexity and deadline.",
  },
  {
    question: "Do you provide plagiarism-free work?",
    answer:
      "Yes. Every project is written from scratch and checked before delivery to ensure originality.",
  },
  {
    question: "Can I request revisions?",
    answer:
      "Absolutely. We provide free revisions until the delivered work matches your requirements.",
  },
  {
    question: "Which countries do you serve?",
    answer:
      "We support students from more than 25 countries including Nepal, India, USA, UK, Canada and Australia.",
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "We accept secure online payments through multiple trusted payment methods depending on your location.",
  },
  {
    question: "Do you develop websites and programming projects?",
    answer:
      "Yes. We also build modern websites, programming projects, research systems and final-year engineering projects.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFaqs = useMemo(() => {
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#030712] py-36 lg:py-40"
    >
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background Glows */}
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
            top: `${15 + (i % 5) * 15}%`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            FAQ
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Frequently Asked
            <span className="text-blue-400"> Questions</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            Find answers to the most common questions about our academic
            writing, thesis, programming and web development services.
          </p>
        </motion.div>

        {/* Trust Badges under heading */}
        <div className="mt-10 flex flex-wrap justify-center gap-4 text-sm text-slate-400">
          <span>✓ 5000+ Happy Students</span>
          <span>•</span>
          <span>✓ 25+ Countries</span>
          <span>•</span>
          <span>✓ 24/7 Support</span>
          <span>•</span>
          <span>✓ Secure Payments</span>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mt-14 max-w-2xl">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              placeholder="Search your question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-2xl border border-slate-800 bg-slate-900/80 py-4 pl-14 pr-5 text-white outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        {/* Support Options */}
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              title: "Live Chat",
              desc: "Talk with our support team.",
            },
            {
              icon: Mail,
              title: "Email Support",
              desc: "Get answers within 24 hours.",
            },
            {
              icon: Phone,
              title: "Call Us",
              desc: "Speak directly with an expert.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                whileHover={{
                  y: -8,
                }}
                className="group relative overflow-hidden rounded-[28px] border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_25px_60px_rgba(37,99,235,.15)]"
              >
                {/* Animated Border */}
                <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-transparent transition-all duration-500 group-hover:border-blue-500/40" />

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20">
                  <Icon size={28} className="text-blue-400" />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-3 text-slate-400">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* FAQ List */}
        <div className="mt-20 space-y-6">
          {filteredFaqs.length === 0 && (
            <div className="rounded-[24px] border border-slate-800 bg-slate-900/70 p-12 text-center">
              <h3 className="text-2xl font-bold text-white">
                No questions found
              </h3>
              <p className="mt-4 text-slate-400">
                Try searching with another keyword.
              </p>
            </div>
          )}

          {filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={faq.question}
                layout
                tabIndex={0}
                role="region"
                className="group relative overflow-hidden rounded-[24px] border border-slate-800 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-950 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-blue-500 hover:shadow-[0_25px_70px_rgba(37,99,235,.18)] focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              >
                {/* Animated Border */}
                <div className="pointer-events-none absolute inset-0 rounded-[24px] border border-transparent transition-all duration-500 group-hover:border-blue-500/40" />

                {/* Glass Reflection */}
                <div className="absolute -left-40 top-0 h-full w-20 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

                {/* Mouse Glow */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
                </div>

                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-8 py-6 text-left relative z-10"
                >
                  <span className="text-lg font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-blue-400">
                    {faq.question}
                  </span>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-blue-600 text-white"
                        : "rotate-0 bg-blue-500/10 text-blue-400"
                    }`}
                  >
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.35,
                      }}
                      className="relative z-10"
                    >
                      <div className="border-t border-slate-800 px-8 py-6">
                        <p className="text-[16px] leading-8 text-slate-300">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 rounded-[32px] border border-slate-800 bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 p-12 text-center relative z-10"
        >
          <h2 className="text-4xl font-bold text-white lg:text-5xl">
            Still Have
            <span className="text-blue-400"> Questions?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-300">
            Our experts are available 24/7 to help you with assignments, thesis
            writing, programming, research papers and web development.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(37,99,235,.35)]"
            >
              Contact Support
            </a>

            <a
              href="#services"
              className="rounded-full border border-slate-700 px-8 py-4 font-semibold text-white transition hover:border-blue-500 hover:bg-slate-800"
            >
              Explore Services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}