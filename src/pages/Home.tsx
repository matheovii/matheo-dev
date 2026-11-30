
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";

import {
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiRust,
} from "react-icons/si";

import { Link } from "react-router-dom";

import TravelMap from "../components/ui/TravelMap";


const titles = [
  "Developer",
  "Lorem ipsum",
  "dolor sit",
  "amet consectetur",
  "adipiscing elit",
  "quisque faucibust",
  "ex sapien",
];

const technologies = [
  {
    number: "01",
    label: "Python",
    icon: SiPython,
  },
  {
    number: "02",
    label: "JavaScript",
    icon: SiJavascript,
  },
  {
    number: "03",
    label: "TypeScript",
    icon: SiTypescript,
  },
  {
    number: "04",
    label: "React",
    icon: SiReact,
  },
  {
    number: "05",
    label: "Tailwind CSS",
    icon: SiTailwindcss,
  },
  {
    number: "06",
    label: "Rust",
    icon: SiRust,
  },
];

export default function Home() {
  const [activeTitle, setActiveTitle] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTitle((current) => (current + 1) % titles.length);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative overflow-hidden">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-red-500/[0.04] blur-[140px]" />

      <section className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col justify-center px-6 py-24 lg:px-10">

        <div className="grid items-center gap-20 lg:grid-cols-[1.3fr_0.7fr]">

          {/* Main introduction */}
          <div className="relative">

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-10 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-red-500" />
              <span className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-400">
                My portfolio
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <p className="mb-3 text-sm font-medium tracking-wide text-neutral-400">
                HELLO, I'M
              </p>

              <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
                Mateusz
                <br />
                Nawrowski<span className="text-red-500">.</span>
              </h1>
            </motion.div>

            {/* Animated title */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-9 flex min-h-9 items-center gap-3"
            >
              <span className="h-6 w-[2px] shrink-0 bg-red-500" />

              <span className="text-lg font-medium text-neutral-400 sm:text-xl">
                <span className="text-neutral-300">I'm a </span>

                <span className="relative inline-grid">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={activeTitle}
                      initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                      transition={{ duration: 0.35 }}
                      className="col-start-1 row-start-1 whitespace-nowrap text-red-400"
                    >
                      {titles[activeTitle]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-7 max-w-xl text-sm leading-8 text-neutral-400 sm:text-base"
            >
              Lorem ipsum dolor sit amet consectetur adipiscing elit. 
              Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis.
              Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/projects"
                className="group flex items-center gap-3 bg-red-500 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-900"
              >
                Explore my work
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/contact"
                className="flex items-center gap-3 border border-white/10 px-6 py-3.5 text-sm font-medium text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
              >
                Get in touch
              </Link>
            </motion.div>

          </div>

          {/* Interests panel */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="border border-white/[0.08] bg-white/[0.015] p-6 sm:p-8 backdrop-blur-lg">

              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-neutral-300">
                  My Stack
                </span>
                <span className="text-xs text-neutral-400">
                  01 — 06
                </span>
              </div>

              <div className="space-y-0">
                {technologies.map((interest, index) => {
                  const Icon = interest.icon;

                  return (
                    <motion.div
                      key={interest.number}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.45 + index * 0.1,
                      }}
                      className="group flex items-center gap-5 border-t border-white/[0.07] py-6"
                    >
                      <span className="text-xs tabular-nums text-neutral-400">
                        {interest.number}
                      </span>

                      <div className="flex flex-1 items-center justify-between gap-3">
                        <div>
                          <h2 className="text-base font-medium text-neutral-200 transition-colors group-hover:text-red-400">
                            {interest.label}
                          </h2>
                        </div>

                        <Icon
                          size={35}
                          strokeWidth={0.2}
                          className="shrink-0 text-neutral-100 transition-colors group-hover:text-red-500"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-neutral-400">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500/70" />
                ... and always learning something new :)
              </div>

            </div>

            {/* Decorative corner */}
            <div className="absolute -bottom-2 -right-2 -z-10 h-20 w-20 border-b border-r border-red-500/30" />
          </motion.div>

        </div>

        {/* Bottom information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-24 flex flex-col justify-between gap-5 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center"
        >

          <a
            href="#explore"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById("explore")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="group flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-neutral-500 transition-colors hover:text-white"
          >
            Scroll to explore
            <ArrowDown
              size={14}
              className="transition-transform group-hover:translate-y-1"
            />
          </a>
        </motion.div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10"> 
        <div className="mt-32">
          <TravelMap />
        </div>
      </section>

    </main>
  );
}
