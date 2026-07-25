"use client";

import { ArrowRight, MessageCircle } from "lucide-react";

export default function CTA() {
  const phone = "917305109921";

  const whatsappMessage = `Hi Global Academic Studio,

I would like to know more about your services.

Please provide more details.

Thank you.`;

  const handleWhatsApp = () => {
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };

  const handleQuote = () => {
    const message = `Hi Global Academic Studio,

I would like to get a free quote for my project.

Please let me know the pricing and process.

Thank you.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 py-24 text-white">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <h2 className="text-4xl font-bold lg:text-5xl">
          Ready to Start Your Project?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
          Whether you need academic writing, a professional website,
          or research assistance, our team is ready to help you.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-5 sm:flex-row">
          <button
            onClick={handleQuote}
            className="flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:bg-gray-100"
          >
            Get Free Quote
            <ArrowRight size={20} />
          </button>

          <button
            onClick={handleWhatsApp}
            className="flex items-center justify-center gap-2 rounded-xl border border-white px-8 py-4 font-semibold transition hover:bg-white/10"
          >
            <MessageCircle size={20} />
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
}