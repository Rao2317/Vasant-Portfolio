
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCode,
  FiShield,
  FiLayers,
} from "react-icons/fi";

import "../styles/home.css";

export default function Home() {
  return (
    <main className="overflow-hidden bg-page">

      {/* Hero Section */}
      <section className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:px-12">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs text-muted">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Available for opportunities
          </div>

          <p className="mb-3 text-xl text-muted">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold tracking-tighter text-ink sm:text-7xl lg:text-8xl">
            Vasant Rao<span className="text-accent">.</span>
          </h1>

          <h2 className="mt-6 text-xl font-medium leading-relaxed text-muted sm:text-2xl">
            Software Developer &amp;
            <span className="block text-ink">
              Cybersecurity Enthusiast
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-base leading-8 text-muted">
            BCA graduate passionate about building modern
            web applications, exploring cybersecurity,
            and turning ideas into meaningful digital
            experiences.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="flex items-center gap-3 rounded-lg bg-ink px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-accent"
            >
              Explore my work
              <FiArrowUpRight />
            </Link>

            <Link
              to="/contact"
              className="rounded-lg border border-line px-6 py-4 text-sm font-medium transition-colors hover:bg-accent-soft"
            >
              Let's talk
            </Link>
          </div>
        </motion.div>

        {/* Right Animated Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="hero-visual"
        >
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />

          <div className="hero-monogram">
            VR<span className="text-accent">.</span>
          </div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="floating-card development-card"
          >
            <FiCode className="text-xl text-accent" />
            Development
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="floating-card security-card"
          >
            <FiShield className="text-xl text-accent" />
            Cybersecurity
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="floating-card design-card"
          >
            <FiLayers className="text-xl text-accent" />
            UI/UX Design
          </motion.div>
        </motion.div>
      </section>

      {/* Introduction Section */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-2 lg:px-12">

          <div>
            <p className="mb-4 text-sm font-medium text-accent">
              01 / Building with purpose
            </p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Turning ideas into digital experiences.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="leading-8 text-muted">
              I combine software development, thoughtful
              interface design and security fundamentals
              to create practical, reliable and
              user-friendly applications.
            </p>

            <Link
              to="/about"
              className="mt-5 inline-flex items-center gap-2 font-medium text-ink hover:text-accent"
            >
              More about me <FiArrowUpRight />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
