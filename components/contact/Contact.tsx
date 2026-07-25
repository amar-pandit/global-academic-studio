"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Globe,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "globalacademicstudio@gmail.com",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+977 9748396451, +91 7305109921",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Kathmandu, Nepal",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "24/7 Support Available",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#030712] py-36 lg:py-40"
    >
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background Glows */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[160px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[160px]" />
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
            duration: 4 + i * 0.25,
            delay: i * 0.2,
          }}
          className="absolute h-2 w-2 rounded-full bg-blue-400"
          style={{
            left: `${5 + i * 8}%`,
            top: `${10 + (i % 5) * 18}%`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
            CONTACT US
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Let's Build Something
            <span className="text-blue-400"> Amazing</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            Have questions about assignments, thesis writing, programming or web
            development? We'd love to hear from you.
          </p>
        </motion.div>

        {/* Content - Balanced Grid Layout */}
        <div className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Contact Info Cards */}
          {contactInfo.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                viewport={{
                  once: true,
                }}
                className="group flex flex-col justify-center rounded-[20px] border border-slate-800 bg-slate-900/50 p-6 backdrop-blur-xl transition-all duration-500 hover:border-blue-500 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20">
                    <Icon size={22} className="text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* WhatsApp Link Card */}
          <motion.a
            href="https://wa.me/917305109921"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group relative block overflow-hidden rounded-[20px] border border-green-500/30 bg-gradient-to-r from-green-600/10 to-emerald-500/10 p-6 backdrop-blur-xl"
          >
            <div className="flex h-full items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-500/20">
                <MessageCircle size={24} className="text-green-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  WhatsApp Support
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Chat instantly with our experts.
                </p>
              </div>
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/10 blur-3xl" />
            </div>

            {/* Glass Reflection */}
            <div className="absolute -left-44 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
          </motion.a>

          {/* Location Map Link Card */}
          <motion.a 
            href="https://maps.app.goo.gl/34THrrz4pxi3VyJu5"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            className="group relative block overflow-hidden rounded-[20px] border border-blue-500/30 bg-gradient-to-r from-blue-600/10 to-cyan-500/10 p-6 backdrop-blur-xl"
          >
            <div className="flex h-full items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20">
                <Globe size={24} className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Our Location
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  View on Google Maps
                </p>
              </div>
            </div>

            {/* Hover Glow */}
            <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
              <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
            </div>

            {/* Glass Reflection */}
            <div className="absolute -left-44 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />
          </motion.a>
          
        </div>

        {/* Trust Badges */}
        <div className="relative z-10 mt-16 flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-400 sm:gap-6 sm:text-sm">
          <span>✓ Secure Communication</span>
          <span className="hidden sm:inline">•</span>
          <span>✓ Fast Response</span>
          <span className="hidden sm:inline">•</span>
          <span>✓ 24/7 Support</span>
          <span className="hidden sm:inline">•</span>
          <span>✓ Trusted Worldwide</span>
        </div>
      </div>
    </section>
  );
}