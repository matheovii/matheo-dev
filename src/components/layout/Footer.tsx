import {
  FaGithub,
  FaInstagram,
  FaYoutube,
  FaDiscord,
} from "react-icons/fa6";

import {
  Mail,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/matheovii/",
    icon: FaGithub,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mateusz.nawrowski/",
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@matheovii",
    icon: FaYoutube,
  },
  {
    label: "Discord",
    href: "https://discord.gg/e9mk7Ezbmv",
    icon: FaDiscord,
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-red-500/50 bg-neutral-950">

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">

        {/* Main footer content */}
        <div className="flex flex-col justify-between gap-12 md:flex-row">

          {/* Brand */}
          <div className="max-w-sm -skew-x-15">
            <a
              href="/"
              className="text-3xl font-bold tracking-tighter text-white"
            >
              M<span className="text-red-500">N</span>
            </a>

            <p className="mt-5 text-sm leading-7 text-neutral-500">
              I'm Mateusz — a technology enthusiast with an interest
              in development, aviation and everything in between.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Get in touch
            </h3>

            <a
              href="mailto:nawrowskimateusz@gmail.com"
              className="group flex items-center gap-3 text-white transition-colors hover:text-red-400"
            >
              <Mail size={17} strokeWidth={1.7} />
              <span className="text-sm">nawrowskimateusz@gmail.com</span>
              <ArrowUpRight
                size={15}
                className="text-neutral-600 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Socials */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Find me on
            </h3>

            <div className="flex flex-col gap-4">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-sm text-neutral-500 transition-colors hover:text-white"
                >
                  <Icon size={17} strokeWidth={1.7} />
                  <span>{label}</span>
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">

          <p className="text-xs text-neutral-600">
            © {new Date().getFullYear()} Mateusz Nawrowski. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-xs text-neutral-600">
              Designed & built with React
            </span>

            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              aria-label="Back to top"
              className="flex items-center gap-2 text-xs text-neutral-500 transition-colors hover:text-red-400"
            >
              Back to top
              <ArrowUp size={14} />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
