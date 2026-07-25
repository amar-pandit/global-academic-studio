"use client";

import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950">
      <div className="text-center">
        <motion.div
          className="h-20 w-20 rounded-full border-4 border-blue-500 border-t-transparent mx-auto"
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "linear",
          }}
        />

        <motion.h2
          className="mt-6 text-2xl font-bold text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Global Academic Studio
        </motion.h2>

        <p className="mt-2 text-gray-400">
          Loading amazing experience...
        </p>
      </div>
    </div>
  );
}