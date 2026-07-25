"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const navLinks = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "Services",
    href: "#services",
  },
  {
    name: "Pricing",
    href: "#pricing",
  },
  {
    name: "Portfolio",
    href: "#portfolio",
  },
  {
    name: "FAQ",
    href: "#faq",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();

    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMobileOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navLinks.map((item) =>
        document.querySelector(item.href)
      );

      sections.forEach((section, index) => {
        if (!section) return;

        const top = section.getBoundingClientRect().top;

        if (top <= 150 && top > -section.clientHeight) {
          setActive(navLinks[index].href);
        }
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <>
      <motion.header
        initial={{
          y: -80,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          duration: 0.7,
        }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-8">
          {/* ========================= */}
          {/* Logo Section */}
          {/* ========================= */}

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href="/" className="group flex items-center">
              <div className="relative flex items-center">
                {/* Background Glow */}
                <div className="absolute inset-0 rounded-full bg-blue-500 blur-2xl opacity-20 group-hover:opacity-60 transition duration-500" />
                
                {/* Image takes full width now without HTML text duplicate */}
                <Image
                  src="/images/logo/logo.png"
                  alt="Global Academic Studio"
                  width={240}
                  height={70}
                  priority
                  className="relative w-[180px] sm:w-[240px] h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Link>
          </motion.div>

          {/* ========================= */}
          {/* Desktop Menu */}
          {/* ========================= */}

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`group relative text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                  active === item.href
                    ? "text-blue-400"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.name}

                <span
                  className={`absolute -bottom-2 left-0 h-[2px] bg-blue-500 transition-all duration-300 ${
                    active === item.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* ========================= */}
          {/* Right Side */}
          {/* ========================= */}

          <div className="hidden lg:flex items-center gap-5">
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              whileHover={{
                scale: 1.05,
                y: -2,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-8 py-3 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:shadow-blue-500/50"
            >
              Get Started
            </motion.a>
          </div>

          {/* ========================= */}
          {/* Mobile Button */}
          {/* ========================= */}

          <button
            onClick={() => setMobileOpen(true)}
            className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-white transition hover:border-blue-500 hover:bg-blue-600 lg:hidden"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600"
          initial={{ width: "0%" }}
          animate={{
            width: scrolled ? "100%" : "0%",
          }}
          transition={{
            duration: 0.5,
          }}
        />
      </motion.header>

      {/* ========================= */}
      {/* Mobile Menu Overlay */}
      {/* ========================= */}

      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* ========================= */}
      {/* Mobile Sidebar */}
      {/* ========================= */}

      <div
        className={`fixed top-0 right-0 z-50 h-screen w-[320px] bg-slate-950 border-l border-slate-800 shadow-2xl transition-all duration-500 lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 p-6">
          <div className="flex items-center">
            <Image
              src="/images/logo/logo.png"
              alt="Global Academic Studio"
              width={180}
              height={60}
              className="w-40 h-auto object-contain"
            />
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg border border-slate-700 p-2 text-white hover:border-blue-500 hover:bg-blue-600 transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Menu */}
        <nav className="mt-8 flex flex-col px-6">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`group flex items-center justify-between rounded-xl px-5 py-4 mb-2 transition-all duration-300 ${
                active === item.href
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <span className="font-medium">{item.name}</span>
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="absolute bottom-8 left-6 right-6">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="flex items-center justify-center rounded-full bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700 hover:shadow-xl"
          >
            Get Started
          </a>
        </div>
      </div>
    </>
  );
}