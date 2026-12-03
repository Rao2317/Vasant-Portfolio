import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Projects.css";

import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiMaximize2,
  FiX,
  FiUsers,
  FiDroplet,
  FiShield,
  FiDatabase,
  FiActivity,
  FiBell,
} from "react-icons/fi";

import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiHtml5,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

const screenshots = [
  {
    image: "home.png",
    title: "Home page",
    description: "Blood donation landing page and navigation.",
  },
  {
    image: "home-stats.png",
    title: "Project statistics",
    description: "Donor, inventory and donation statistics.",
  },
  {
    image: "donors.png",
    title: "Donor dashboard",
    description: "Animated blood donor dashboard.",
  },
  {
    image: "donor-profile.png",
    title: "Donor profile",
    description: "Donor information and donation status.",
  },
  {
    image: "eligibility.png",
    title: "Eligibility checker",
    description: "Rule-based donation eligibility assessment.",
  },
  {
    image: "history.png",
    title: "Donation history",
    description: "Donation records, filters and notifications.",
  },
  {
    image: "contact.png",
    title: "Contact page",
    description: "Blood bank contact information.",
  },
  {
    image: "contact-form.png",
    title: "Contact and emergency request",
    description: "Contact and emergency blood request forms.",
  },
  {
    image: "about.png",
    title: "About page",
    description: "Project introduction, mission and vision.",
  },
];

const technologies = [
  { name: "React.js", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#292824" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "JavaScript", icon: SiJavascript, color: "#D4B830" },
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
];

const features = [
  {
    icon: FiUsers,
    title: "Donor management",
    description:
      "Organized donor profiles, personal information and donation status.",
  },
  {
    icon: FiDroplet,
    title: "Blood stock management",
    description:
      "An interface for viewing and managing blood groups and available quantities.",
  },
  {
    icon: FiShield,
    title: "Eligibility checker",
    description:
      "Rule-based screening using age, weight, donation history and health information.",
  },
  {
    icon: FiDatabase,
    title: "CRUD operations",
    description:
      "Designed to support creating, reading, updating and deleting blood bank records.",
  },
  {
    icon: FiActivity,
    title: "Donation history",
    description:
      "Structured donation records containing dates, locations, blood types and status.",
  },
  {
    icon: FiBell,
    title: "Notifications and alerts",
    description:
      "Interface for displaying urgent blood requirements and donation reminders.",
  },
];

const imagePath = "/projects/bloodbank/";

export default function Projects() {
  const [activeImage, setActiveImage] = useState(0);
  const [preview, setPreview] = useState(false);

  const nextImage = () => {
    setActiveImage(
      (prev) => (prev + 1) % screenshots.length
    );
  };

  const previousImage = () => {
    setActiveImage(
      (prev) =>
        (prev - 1 + screenshots.length) % screenshots.length
    );
  };

  useEffect(() => {
    if (!preview) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setPreview(false);
      }

      if (event.key === "ArrowRight") {
        setActiveImage(
          (prev) => (prev + 1) % screenshots.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImage(
          (prev) =>
            (prev - 1 + screenshots.length) %
            screenshots.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [preview]);

  return (
    <main className="projects-page">

      {/* Page Introduction */}

      <motion.section
        className="projects-intro"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="projects-label">
          04 / Selected work
        </span>

        <h1>
          Projects<span>.</span>
        </h1>

        <p>
          A collection of practical applications that reflect
          my interest in software development, thoughtful
          design and solving real-world problems.
        </p>
      </motion.section>

      {/* Featured Project */}

      <motion.section
        className="featured-project"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15 }}
      >

        {/* Project Gallery */}

        <div className="project-gallery">

          <div className="gallery-header">
            <div className="browser-dots">
              <span />
              <span />
              <span />
            </div>

            <span>Blood Bank Management System</span>

            <button
              className="expand-button"
              onClick={() => setPreview(true)}
              aria-label="Expand screenshot"
            >
              <FiMaximize2 />
            </button>
          </div>

          <div className="gallery-image">

            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={
                  imagePath +
                  screenshots[activeImage].image
                }
                alt={screenshots[activeImage].title}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setPreview(true)}
              />
            </AnimatePresence>

          </div>

          <div className="gallery-controls">

            <button
              onClick={previousImage}
              aria-label="Previous screenshot"
            >
              <FiArrowLeft />
            </button>

            <div className="gallery-caption">
              <h4>{screenshots[activeImage].title}</h4>
              <p>
                {String(activeImage + 1).padStart(2, "0")}
                {" / "}
                {String(screenshots.length).padStart(2, "0")}
              </p>
            </div>

            <button
              onClick={nextImage}
              aria-label="Next screenshot"
            >
              <FiArrowRight />
            </button>

          </div>

          <div className="gallery-thumbnails">

            {screenshots.map((item, index) => (
              <button
                key={item.image}
                onClick={() => setActiveImage(index)}
                aria-label={`View ${item.title}`}
                aria-pressed={activeImage === index}
                className={
                  activeImage === index
                    ? "thumbnail active"
                    : "thumbnail"
                }
              >
                <img
                  src={imagePath + item.image}
                  alt={item.title}
                  loading="lazy"
                />
              </button>
            ))}

          </div>

          <p className="screenshot-note">
            Original screenshots from the project documentation.
          </p>

        </div>

        {/* Project Information */}

        <div className="project-information">

          <div className="project-category">
            <span className="project-status-dot" />
            Academic project · 2026
          </div>

          <h2>Blood Bank Management System</h2>

          <p className="project-subtitle">
            Full-stack web application
          </p>

          <p className="project-description">
            A MERN stack application developed to simplify
            blood bank operations by digitizing donor
            information, blood stock records and donation
            management.
          </p>

          <p className="project-description">
            The project focuses on reducing manual paperwork,
            improving access to blood availability information
            and providing an intuitive interface for managing
            blood bank records.
          </p>

          <div className="project-meta">

            <div>
              <span>Project type</span>
              <h4>Academic team project</h4>
            </div>

            <div>
              <span>Domain</span>
              <h4>Healthcare management</h4>
            </div>

            <div>
              <span>Completed</span>
              <h4>June 2026</h4>
            </div>

            <div>
              <span>Architecture</span>
              <h4>MERN stack</h4>
            </div>

          </div>

          <button
            className="project-view-button"
            onClick={() => setPreview(true)}
          >
            Explore project interface
            <FiArrowUpRight />
          </button>

        </div>

      </motion.section>

      {/* Technology Stack */}

      <motion.section
        className="project-technologies"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >

        <span className="projects-label">
          Development stack
        </span>

        <h2>Technologies used.</h2>

        <div className="technology-grid">

          {technologies.map((tech, index) => (
            <motion.div
              className="technology-card"
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -7 }}
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 8 }}
              >
                <tech.icon
                  style={{ color: tech.color }}
                />
              </motion.div>

              <span>{tech.name}</span>

            </motion.div>
          ))}

        </div>

      </motion.section>

      {/* Project Objectives */}

      <section className="project-objectives">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="projects-label">
            Problem and solution
          </span>

          <h2>Why this project?</h2>

          <p>
            Traditional blood bank management relies heavily
            on manual registers and spreadsheets, making
            information retrieval and record maintenance
            time-consuming.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>The proposed solution</h3>

          <p>
            A centralized web-based application that organizes
            donor records, blood availability and donation
            information using a modern full-stack architecture.
          </p>

          <div className="objective-tags">
            <span>Reduced paperwork</span>
            <span>Centralized records</span>
            <span>Improved accessibility</span>
            <span>User-friendly interface</span>
          </div>

        </motion.div>

      </section>

      {/* Key Features */}

      <section className="project-features">

        <span className="projects-label">
          Core functionality
        </span>

        <h2>Key features.</h2>

        <div className="project-feature-grid">

          {features.map((feature, index) => (
            <motion.article
              className="project-feature-card"
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -5 }}
            >

              <div className="feature-icon">
                <feature.icon />
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </motion.article>
          ))}

        </div>

      </section>

      {/* System Architecture */}

      <section className="project-architecture">

        <span className="projects-label">
          Technical overview
        </span>

        <h2>System architecture.</h2>

        <div className="architecture-flow">

          <div className="architecture-card">
            <SiReact />
            <h3>Frontend</h3>
            <p>React.js</p>
          </div>

          <FiArrowRight className="architecture-arrow" />

          <div className="architecture-card">
            <SiNodedotjs />
            <h3>Backend</h3>
            <p>Node.js & Express.js</p>
          </div>

          <FiArrowRight className="architecture-arrow" />

          <div className="architecture-card">
            <SiMongodb />
            <h3>Database</h3>
            <p>MongoDB</p>
          </div>

        </div>

        <p className="architecture-description">
          React provides the user interface, Node.js and
          Express.js handle backend operations, and MongoDB
          provides the data storage layer.
        </p>

      </section>

      {/* Fullscreen Image Preview */}

      <AnimatePresence>

        {preview && (
          <motion.div
            className="project-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Project screenshot preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(false)}
          >

            <button
              autoFocus
              className="lightbox-close"
              onClick={() => setPreview(false)}
              aria-label="Close preview"
            >
              <FiX />
            </button>

            <div
              className="lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >

              <button
                className="lightbox-arrow"
                onClick={previousImage}
                aria-label="Previous screenshot"
              >
                <FiArrowLeft />
              </button>

              <motion.img
                key={activeImage}
                src={
                  imagePath +
                  screenshots[activeImage].image
                }
                alt={screenshots[activeImage].title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              />

              <button
                className="lightbox-arrow"
                onClick={nextImage}
                aria-label="Next screenshot"
              >
                <FiArrowRight />
              </button>

              <div className="lightbox-caption">

                <h3>{screenshots[activeImage].title}</h3>

                <p>
                  {screenshots[activeImage].description}
                </p>

              </div>

            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </main>
  );
}