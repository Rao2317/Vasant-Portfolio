
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaAngular,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaLinux,
  FaPython,
  FaJava,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiMysql,
  SiIonic,
} from "react-icons/si";

import {
  FiCode,
  FiServer,
  FiShield,
  FiTool,
  FiGlobe,
  FiLock,
  FiAward,
  FiArrowUpRight,
  FiTerminal,
} from "react-icons/fi";

import "../styles/skills.css";


/* =========================================
   FLOATING TECHNOLOGY LOGOS
========================================= */

const floatingLogos = [
  {
    icon: FaReact,
    color: "#149ECA",
    position: "float-react",
  },
  {
    icon: FaJs,
    color: "#E5B900",
    position: "float-js",
  },
  {
    icon: FaPython,
    color: "#3776AB",
    position: "float-python",
  },
  {
    icon: FaNodeJs,
    color: "#539E43",
    position: "float-node",
  },
  {
    icon: FaFigma,
    color: "#A259FF",
    position: "float-figma",
  },
  {
    icon: SiMongodb,
    color: "#47A248",
    position: "float-mongo",
  },
  {
    icon: SiTailwindcss,
    color: "#06B6D4",
    position: "float-tailwind",
  },
  {
    icon: FaGithub,
    color: "#292824",
    position: "float-github",
  },
];


/* =========================================
   SKILL CATEGORIES
========================================= */

const skillCategories = [
  {
    title: "Frontend Development",
    icon: FiCode,
    description:
      "Building responsive and interactive user interfaces.",

    skills: [
      { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
      { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", icon: FaJs, color: "#C5A124" },
      { name: "React.js", icon: FaReact, color: "#149ECA" },
      { name: "Angular", icon: FaAngular, color: "#DD0031" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },

  {
    title: "Backend & Database",
    icon: FiServer,
    description:
      "Developing server-side applications and managing data.",

    skills: [
      { name: "Node.js", icon: FaNodeJs, color: "#539E43" },
      { name: "Express.js", icon: SiExpress, color: "#292824" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "REST APIs", icon: FiGlobe, color: "#a58a60" },
    ],
  },

  {
    title: "Programming Languages",
    icon: FiTerminal,
    description:
      "Programming fundamentals and problem-solving.",

    skills: [
      { name: "JavaScript", icon: FaJs, color: "#C5A124" },
      { name: "Python", icon: FaPython, color: "#3776AB" },
      { name: "Java", icon: FaJava, color: "#E76F00" },
      { name: "C Programming", icon: FiCode, color: "#64748B" },
    ],
  },

  {
    title: "Design & Development Tools",
    icon: FiTool,
    description:
      "Designing interfaces and managing development workflows.",

    skills: [
      { name: "Figma", icon: FaFigma, color: "#A259FF" },
      { name: "Ionic", icon: SiIonic, color: "#3880FF" },
      { name: "Git", icon: FaGitAlt, color: "#F05032" },
      { name: "GitHub", icon: FaGithub, color: "#292824" },
      { name: "VS Code", icon: FiCode, color: "#007ACC" },
    ],
  },

  {
    title: "Cybersecurity",
    icon: FiShield,
    description:
      "Continuously developing knowledge of security concepts.",

    skills: [
      { name: "Linux", icon: FaLinux, color: "#292824" },
      { name: "Networking", icon: FiGlobe, color: "#a58a60" },
      { name: "Web Security", icon: FiLock, color: "#a58a60" },
      { name: "Security Fundamentals", icon: FiShield, color: "#a58a60" },
    ],
  },
];


/* =========================================
   CERTIFICATIONS
========================================= */

const certifications = [
  {
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google · Coursera",
    description:
      "Cybersecurity fundamentals, network security, Linux, SQL and security operations.",
  },
];


/* =========================================
   SKILLS COMPONENT
========================================= */

export default function Skills() {

  const reduceMotion = useReducedMotion();

  return (

    <main className="min-h-screen overflow-hidden bg-page">

      {/* =====================================
          ANIMATED HERO SECTION
      ===================================== */}

      <section className="skills-hero">

        {/* Background Glow */}

        <div className="skills-hero-glow" />

        <div className="skills-hero-grid" />


        {/* Floating Technology Logos */}

        <div className="floating-logos" aria-hidden="true">

          {floatingLogos.map((logo, index) => {

            const Icon = logo.icon;

            return (

              <motion.div
                key={logo.position}
                className={`floating-logo ${logo.position}`}
                initial={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.5,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >

                <motion.div
                  className="floating-logo-inner"
                  animate={
                    reduceMotion
                      ? { y: 0, rotate: 0 }
                      : {
                          y: [0, -15, 0],
                          rotate: [-5, 5, -5],
                        }
                  }
                  transition={{
                    duration: 4 + index * 0.3,
                    repeat: reduceMotion ? 0 : Infinity,
                    ease: "easeInOut",
                  }}
                  whileHover={{
                    scale: reduceMotion ? 1 : 1.15,
                  }}
                >

                  <Icon
                    style={{ color: logo.color }}
                    className="floating-tech-icon"
                  />

                </motion.div>

              </motion.div>

            );

          })}

        </div>


        {/* Hero Heading */}

        <div className="skills-hero-content">

          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 text-sm font-medium text-accent"
          >
            03 / My skills
          </motion.p>


          <motion.h1
            initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="skills-hero-title"
          >

            Tools, technologies

            <span className="skills-highlight">
              &amp; expertise.
            </span>

          </motion.h1>


          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="skills-hero-description"
          >

            A combination of technical knowledge,
            creative thinking and continuous learning
            across software development, design and
            cybersecurity.

          </motion.p>


          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.7,
            }}
            className="skills-hero-divider"
          />

        </div>

      </section>


      {/* =====================================
          TECHNICAL SKILLS
      ===================================== */}

      <section className="mx-auto max-w-6xl space-y-8 px-6 pb-20">

        {skillCategories.map((category, index) => {

          const CategoryIcon = category.icon;

          return (

            <motion.div
              key={category.title}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 25,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="skill-category"
            >

              {/* Category Heading */}

              <div className="skill-category-heading">

                <div className="category-icon">

                  <CategoryIcon className="text-2xl text-accent" />

                </div>

                <h2 className="text-2xl font-semibold tracking-tight text-ink">

                  {category.title}

                </h2>

                <p className="mt-3 text-sm leading-6 text-muted">

                  {category.description}

                </p>

              </div>


              {/* Technology Cards */}

              <div className="technology-grid">

                {category.skills.map((skill) => {

                  const SkillIcon = skill.icon;

                  return (

                    <motion.div
                      key={skill.name}
                      whileHover={
                        reduceMotion
                          ? {}
                          : { y: -6, scale: 1.03 }
                      }
                      transition={{ duration: 0.2 }}
                      className="technology-card"
                    >

                      <SkillIcon
                        style={{ color: skill.color }}
                        className="technology-icon"
                      />

                      <p className="technology-name">

                        {skill.name}

                      </p>

                    </motion.div>

                  );

                })}

              </div>

            </motion.div>

          );

        })}

      </section>


      {/* =====================================
          CERTIFICATIONS SECTION
      ===================================== */}

      <section className="border-y border-line bg-white">

        <div className="mx-auto max-w-6xl px-6 py-20">

          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 20,
            }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10 text-center"
          >

            <p className="mb-4 text-sm font-medium text-accent">

              3.1 / Professional development

            </p>

            <h2 className="text-4xl font-semibold tracking-tight">

              Certifications.

            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-muted">

              Continuing to expand my knowledge through
              professional courses and industry-focused
              learning.

            </p>

          </motion.div>


          <div className="mx-auto max-w-3xl space-y-5">

            {certifications.map((certificate) => (

              <motion.article
                key={certificate.title}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 20,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={reduceMotion ? {} : { y: -4 }}
                className="certificate-card"
              >

                <div className="certificate-icon">

                  <FiAward className="text-3xl text-accent" />

                </div>

                <div>

                  <h3 className="text-xl font-semibold leading-snug">

                    {certificate.title}

                  </h3>

                  <p className="mt-2 text-sm font-medium text-accent">

                    {certificate.issuer}

                  </p>

                  <p className="mt-4 text-sm leading-7 text-muted">

                    {certificate.description}

                  </p>

                </div>

              </motion.article>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================
          BOTTOM CTA SECTION
      ===================================== */}

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 20,
          }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">

            Putting knowledge into practice.

          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-muted">

            Explore how I apply these technologies and
            concepts to practical software development
            projects.

          </p>

          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-ink px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-accent"
          >

            Explore my projects

            <FiArrowUpRight />

          </Link>

        </motion.div>

      </section>

    </main>

  );

}
