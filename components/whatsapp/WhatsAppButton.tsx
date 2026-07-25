"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/917305109921"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      initial={{
        scale: 0,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
        y: [0, -8, 0],
      }}
      transition={{
        duration: 0.5,
        y: {
          repeat: Infinity,
          duration: 2,
        },
      }}
      className="group fixed left-8 z-50 bottom-[calc(env(safe-area-inset-bottom)+1rem)]"
    >
      {/* Tooltip Message */}
      <div className="absolute left-20 top-1/2 hidden -translate-y-1/2 md:block">
        <div className="opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 rounded-2xl border border-slate-700 bg-slate-900/95 backdrop-blur-xl px-5 py-3 shadow-2xl">
          <p className="font-semibold text-white">Chat with us 👋</p>
          <p className="mt-1 text-sm text-slate-400">
            Usually replies in a few minutes
          </p>
        </div>
      </div>

      {/* Pulse Ring */}
      <span className="absolute inset-0 animate-ping rounded-full bg-green-500/30" />

      {/* Button */}
      <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-green-400/30 bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-[0_20px_50px_rgba(34,197,94,.35)] transition-all duration-300 group-hover:-translate-y-2 group-hover:scale-110">
        {/* Hover Glow */}
        <div className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-400/30 blur-3xl" />
        </div>

        {/* Shine Effect */}
        <div className="absolute -left-20 top-0 h-full w-10 rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />

        {/* Icon */}
        <MessageCircle
          size={30}
          className="relative z-10 transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Notification Dot */}
      <span className="absolute bottom-1 right-1 flex h-4 w-4">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-75" />
        <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-lime-500" />
      </span>
    </motion.a>
  );
}