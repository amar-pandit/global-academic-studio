"use client";

import { Users, FolderOpen, Award, Globe } from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "1000+",
    title: "Happy Clients",
  },
  {
    icon: FolderOpen,
    number: "500+",
    title: "Projects Completed",
  },
  {
    icon: Award,
    number: "50+",
    title: "Expert Writers",
  },
  {
    icon: Globe,
    number: "25+",
    title: "Countries Served",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="text-center bg-white/10 rounded-2xl p-8 hover:bg-white/20 transition"
              >
                <Icon size={45} className="mx-auto mb-5" />

                <h2 className="text-4xl font-bold">
                  {item.number}
                </h2>

                <p className="mt-3 text-blue-100">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}