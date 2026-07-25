"use client";

import { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const projects = [
  {
    title: "Research Thesis",
    category: "Research",
    image: "/images/portfolio/project1.png",
  },
  {
    title: "Assignment Writing",
    category: "Assignment",
    image: "/images/portfolio/project2.png",
  },
  {
    title: "Web Development",
    category: "Development",
    image: "/images/portfolio/project3.png",
  },
  {
    title: "Programming Project",
    category: "Programming",
    image: "/images/portfolio/project4.png",
  },
  {
    title: "IEEE Paper",
    category: "Research",
    image: "/images/portfolio/project5.png",
  },
  {
    title: "UI/UX Design",
    category: "Design",
    image: "/images/portfolio/project6.png",
  },
];

const categories = [
  "All",
  "Research",
  "Assignment",
  "Development",
  "Programming",
  "Design",
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#030712] py-28 lg:py-32"
    >
      {/* Premium Top Border */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

      {/* Background Blur */}
      <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="absolute bottom-20 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

      {/* Floating Particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 4 + i * 0.2,
            delay: i * 0.3,
          }}
          className="absolute h-2 w-2 rounded-full bg-blue-400"
          style={{
            left: `${10 + i * 8}%`,
            top: `${20 + (i % 5) * 15}%`,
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
            PORTFOLIO
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
            Our Recent
            <span className="text-blue-400"> Projects</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-400">
            Explore some of our best academic, programming, research and web
            development projects completed for students worldwide.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-blue-500 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                role="button"
                tabIndex={0}
                className="group relative cursor-pointer overflow-hidden rounded-[28px] border border-slate-800 bg-slate-900/70 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-blue-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                  <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
                </div>

                {/* Glass Shine */}
                <div className="absolute -left-40 top-0 h-full w-24 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100" />

                {/* Animated Border */}
                <div className="pointer-events-none absolute inset-0 z-10 rounded-[28px] border border-transparent transition-all duration-500 group-hover:border-blue-500/40" />

                {/* Featured Badge */}
                {index === 0 && (
                  <div className="absolute left-5 top-5 z-20 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-900 shadow-lg">
                    ⭐ Featured
                  </div>
                )}

                {/* Image */}
                <div className="relative h-64 overflow-hidden md:h-72">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent transition-all duration-500 group-hover:from-black/90" />
                </div>

                {/* Content */}
                <div className="relative z-10 p-7">
                  <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                    {project.category}
                  </span>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-white transition-all duration-300 group-hover:text-blue-400">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    Professional academic work completed with modern tools,
                    proper documentation and high quality standards.
                  </p>

                  <div className="mt-7 inline-flex items-center font-semibold text-blue-400 transition-all duration-300 group-hover:translate-x-2">
                    View Details
                    <ArrowUpRight
                      size={18}
                      className="ml-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mt-24 rounded-[32px] border border-slate-800 bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 p-12 text-center"
        >
          <h2 className="text-4xl font-bold text-white">
            Ready to Start Your Project?
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-slate-300">
            Let's build your assignment, thesis, research paper, programming
            project or business website with premium quality.
          </p>
          <a
            href="#contact"
            className="mt-10 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(37,99,235,.35)]"
          >
            Contact Us Today
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-6 backdrop-blur-lg"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-[32px] border border-slate-800 bg-slate-900"
              role="dialog"
              aria-modal="true"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 z-30 rounded-full bg-slate-800 p-3 text-white transition hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <X size={20} />
              </button>

              <div className="relative h-[500px] w-full">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>

              <div className="p-8">
                <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                  {selectedProject.category}
                </span>
                <h2 className="mt-6 text-4xl font-bold text-white">
                  {selectedProject.title}
                </h2>
                <p className="mt-4 text-slate-400">
                  This is one of our featured academic and development projects,
                  completed with high quality standards, modern technologies,
                  and professional documentation.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}