import { NavLink } from "react-router-dom";
import {
  FaGithub,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Projects", "/projects"],
  ["Contact", "/contact"],
] as const; 

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 relative w-full bg-neutral-950/75 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">

        {/* Logo */}
        <NavLink
          to="/"
          className="shrink-0 text-4xl! font-bold tracking-tighter text-white -skew-x-15"
          aria-label="Mateusz Nawrowski - Home"
        >
          M<span className="text-red-500">N</span>
        </NavLink>

        {/* Navigation */}
        <nav className="flex flex-1 items-center justify-center gap-6 sm:gap-8 lg:gap-10">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `relative shrink-0 py-2 text-sm font-medium transition-colors duration-300
                after:absolute after:bottom-0 after:left-0 after:h-[2px]
                after:bg-red-500 after:transition-all after:duration-300
                ${
                  isActive
                    ? "text-white after:w-full"
                    : "text-neutral-500 after:w-0 hover:text-white hover:after:w-full"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Social links */}
        <div className="flex shrink-0 items-center gap-5">
          <a
            href="https://github.com/matheovii/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-neutral-500 transition-colors duration-300 hover:text-white"
          >
            <FaGithub size={18} />
          </a>

          <a
            href="https://www.instagram.com/mateusz.nawrowski/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-neutral-500 transition-colors duration-300 hover:text-white"
          >
            <FaInstagram size={18} />
          </a>

          <a
            href="https://www.youtube.com/@matheovii"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="text-neutral-500 transition-colors duration-300 hover:text-white"
          >
            <FaYoutube size={18} />
          </a>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-red-500/50" />
      </div>

    </header>
  );
}
