
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const ScrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">

        {/* Logo */}
        <NavLink to="/" className="text-3xl font-bold tracking-tighter">
          VR<span className="text-accent">.</span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={ScrollToTop}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-ink border-b-2 border-accent pb-1"
                    : "text-muted hover:text-ink"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Resume Button */}
        <a
          href="/Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent"

        >
          Resume <FiArrowUpRight />
        </a>

        {/* Mobile Menu Button */}
        <button
          className="text-2xl lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {open && (
        <div className="flex flex-col gap-5 border-t border-line px-6 py-6 lg:hidden">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-accent"
                  : "text-muted"
              }
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href="/Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent"
          >
            Resume <FiArrowUpRight />
          </a>
        </div>
      )}
    </header>
  );
}
