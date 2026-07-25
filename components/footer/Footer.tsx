"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

const services = [
  "Assignment Writing",
  "Thesis Writing",
  "Programming Projects",
  "Web Development",
  "Research Papers",
  "Presentation Design",
];

// 🔴 SOCIAL LINKS UPDATED HERE
const socials = [
  {
    name: "Facebook",
    icon: FiFacebook,
    href: "https://facebook.com/globalacademicstudio", // Blank tha, maine default rakha hai
  },
  {
    name: "Instagram",
    icon: FiInstagram,
    href: "https://www.instagram.com/globalacademicstudio/",
  },
  {
    name: "LinkedIn",
    icon: FiLinkedin,
    href: "https://www.linkedin.com/feed/",
  },
  {
    name: "GitHub",
    icon: FiGithub,
    href: "https://github.com/amar-pandith",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-[#020617]">
      {/* Premium Top Border */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background Glows */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[150px]" />

      {/* Floating Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -18, 0],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + i * 0.3,
          }}
          className="absolute h-2 w-2 rounded-full bg-blue-400"
          style={{
            left: `${10 + i * 10}%`,
            top: `${15 + (i % 4) * 20}%`,
          }}
        />
      ))}

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-4">
          
          {/* Column 1: Brand Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500">
                <GraduationCap className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Global Academic Studio
                </h2>
                <p className="text-sm text-slate-400">Academic Excellence</p>
              </div>
            </div>
            <p className="mt-6 leading-8 text-slate-400">
              Helping students worldwide with assignments, thesis writing,
              programming, research and web development.
            </p>
          </motion.div>

          {/* Column 2: Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white">Quick Links</h3>
            <ul className="mt-6 space-y-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-md text-slate-400 transition-all duration-300 hover:translate-x-2 hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3: Services */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white">Services</h3>
            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li key={service}>
                  <span className="inline-flex cursor-pointer text-slate-400 transition-all duration-300 hover:translate-x-2 hover:text-blue-400">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4: Contact & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white">Contact</h3>
            <div className="mt-6 space-y-5">
              {/* 🔴 CONTACT DETAILS UPDATED HERE */}
              <a href="mailto:globalacademicstudio@gmail.com" className="group flex items-center gap-3 text-slate-400 transition-all duration-300 hover:translate-x-2 hover:text-white">
                <Mail size={18} className="text-blue-400 transition-transform duration-300 group-hover:scale-110" />
                <span>globalacademicstudio@gmail.com</span>
              </a>
              <a href="tel:+917305109921" className="group flex items-center gap-3 text-slate-400 transition-all duration-300 hover:translate-x-2 hover:text-white">
                <Phone size={18} className="text-blue-400 transition-transform duration-300 group-hover:scale-110" />
                <span>+91 73051 09921</span>
              </a>
              <div className="group flex items-center gap-3 text-slate-400 transition-all duration-300 hover:translate-x-2 hover:text-white">
                <MapPin size={18} className="text-blue-400 transition-transform duration-300 group-hover:scale-110" />
                <span>Kathmandu  kamalpokhari, Nepal</span>
              </div>
            </div>

            <h3 className="mt-8 text-xl font-bold text-white">Follow Us</h3>
            <div className="mt-6 flex gap-4">
              {socials.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={index}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    whileHover={{
                      y: -6,
                      scale: 1.08,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="group flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 transition-all duration-300 hover:border-blue-500 hover:bg-blue-500/10 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                  >
                    <Icon
                      size={20}
                      className="text-slate-400 transition-colors duration-300 group-hover:text-blue-400"
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-20 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <p className="text-center text-sm text-slate-400 md:text-left">
              © {new Date().getFullYear()} Global Academic Studio. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/privacy-policy"
                className="text-sm text-slate-400 transition hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 rounded-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-slate-400 transition hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 rounded-sm"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/refund-policy"
                className="text-sm text-slate-400 transition hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 rounded-sm"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}