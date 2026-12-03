
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FiBriefcase,
  FiMapPin,
  FiCalendar,
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiUsers,
  FiTarget,
  FiCheckCircle,
} from "react-icons/fi";

import {
  FaReact,
  FaNodeJs,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaAngular,
  FaFigma,
} from "react-icons/fa";

import { SiIonic } from "react-icons/si";

import "../styles/Experience.css";


/* =========================================
   TECHNOLOGY ICONS
========================================= */

const technologies = {
  "React.js": {
    icon: FaReact,
    color: "#149ECA",
  },
  "Node.js": {
    icon: FaNodeJs,
    color: "#539E43",
  },
  JavaScript: {
    icon: FaJs,
    color: "#C5A124",
  },
  HTML5: {
    icon: FaHtml5,
    color: "#E34F26",
  },
  CSS3: {
    icon: FaCss3Alt,
    color: "#1572B6",
  },
  Angular: {
    icon: FaAngular,
    color: "#DD0031",
  },
  Figma: {
    icon: FaFigma,
    color: "#A259FF",
  },
  Ionic: {
    icon: SiIonic,
    color: "#3880FF",
  },
};


/* =========================================
   PROFESSIONAL EXPERIENCE
========================================= */

const experiences = [
  {
    company: "GreatZero",
    initials: "GZ",
    role: "Software Developer",
    duration: "July 2023 – August 2024",
    location: "Vadodara, Gujarat",
    icon: FiCode,

    description:
      "Worked as a software developer, contributing to web application development using modern JavaScript technologies and responsive interface development.",

    responsibilities: [
      "Developed responsive web applications using React.js and JavaScript.",

      "Created reusable frontend components and maintained consistent application interfaces.",

      "Worked with Node.js and backend development concepts to support application functionality.",

      "Contributed to debugging, troubleshooting and improving application functionality.",

      "Collaborated with team members to understand requirements and implement practical software solutions.",
    ],

    stack: [
      "React.js",
      "Node.js",
      "JavaScript",
      "HTML5",
      "CSS3",
    ],
  },

  {
    company: "Digikentro",
    initials: "DK",
    role: "UI/UX Developer",
    duration: "2022 – 2023",
    location: "Vadodara, Gujarat",
    icon: FiLayers,

    description:
      "Worked on designing clean, intuitive and user-friendly interfaces for digital products, focusing on usability, visual consistency and responsive web experiences.",

    responsibilities: [
      "Designed intuitive and user-friendly interfaces for digital products and web applications.",

      "Created responsive page layouts and reusable UI components with attention to visual consistency.",

      "Worked with Figma to develop interface designs and translate requirements into practical solutions.",

      "Contributed to improving user journeys and overall usability of digital interfaces.",

      "Coordinated with development team members to support accurate implementation of interface designs.",
    ],

    stack: [
      "Figma",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Ionic",
      "Angular",
      "React.js",
      "Node.js",
    ],
  },
];


/* =========================================
   PROFESSIONAL LEARNING
========================================= */

const learnings = [
  {
    icon: FiCode,
    title: "Software development",
    description:
      "Building maintainable applications and developing practical problem-solving skills.",
  },

  {
    icon: FiLayers,
    title: "Design thinking",
    description:
      "Understanding user requirements and creating intuitive, visually consistent interfaces.",
  },

  {
    icon: FiUsers,
    title: "Team collaboration",
    description:
      "Working with development teams, communicating ideas and contributing to shared objectives.",
  },

  {
    icon: FiTarget,
    title: "Professional growth",
    description:
      "Adapting to new technologies, improving technical knowledge and learning continuously.",
  },
];


/* =========================================
   EXPERIENCE COMPONENT
========================================= */

export default function Experience() {

  const reduceMotion = useReducedMotion();

  return (

    <main className="experience-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="experience-hero">

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="experience-hero-content"
        >

          <p className="experience-label">
            05 / Professional journey
          </p>

          <h1>
            Experience<span>.</span>
          </h1>

          <p className="experience-hero-description">
            From designing intuitive digital interfaces
            to developing functional web applications,
            every experience has shaped my approach
            to technology and professional growth.
          </p>

        </motion.div>


        {/* Animated Hero Visual */}

        <motion.div
          className="experience-hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
        >

          <div className="experience-orbit orbit-one" />

          <div className="experience-orbit orbit-two" />

          <div className="experience-visual-center">
            <FiBriefcase />
          </div>

          <motion.div
            className="experience-floating floating-code"
            animate={
              reduceMotion
                ? {}
                : { y: [0, -12, 0] }
            }
            transition={{
              duration: 4,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            <FiCode />
          </motion.div>

          <motion.div
            className="experience-floating floating-design"
            animate={
              reduceMotion
                ? {}
                : { y: [0, 12, 0] }
            }
            transition={{
              duration: 4.5,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            <FiLayers />
          </motion.div>

          <motion.div
            className="experience-floating floating-team"
            animate={
              reduceMotion
                ? {}
                : { y: [0, -10, 0] }
            }
            transition={{
              duration: 5,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            <FiUsers />
          </motion.div>

        </motion.div>

      </section>


      {/* =====================================
          CAREER OVERVIEW
      ===================================== */}

      <section className="experience-overview">

        <div className="experience-overview-item">
          <h2>02</h2>
          <p>Companies</p>
        </div>

        <div className="experience-overview-item">
          <h2>02</h2>
          <p>Professional roles</p>
        </div>

        <div className="experience-overview-item">
          <h2>2022–24</h2>
          <p>Professional journey</p>
        </div>

      </section>


      {/* =====================================
          EXPERIENCE TIMELINE
      ===================================== */}

      <section className="experience-timeline-section">

        <div className="experience-section-heading">

          <p className="experience-label">
            Career timeline
          </p>

          <h2>Where I've worked.</h2>

          <p>
            Professional experiences that helped me
            develop both technical and creative skills.
          </p>

        </div>


        <div className="experience-timeline">

          <div className="experience-timeline-line" />

          {experiences.map((experience, index) => {

            const RoleIcon = experience.icon;

            return (

              <motion.article
                key={experience.company}
                className="experience-timeline-item"
                initial={{
                  opacity: 0,
                  x: reduceMotion ? 0 : 30,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >

                {/* Timeline Marker */}

                <div className="experience-timeline-marker">
                  <RoleIcon />
                </div>


                {/* Experience Card */}

                <div className="experience-card">

                  <div className="experience-card-header">

                    <div className="experience-company-logo">
                      {experience.initials}
                    </div>

                    <div className="experience-company-info">

                      <h3>{experience.company}</h3>

                      <p className="experience-role">
                        {experience.role}
                      </p>

                    </div>

                  </div>


                  {/* Date and Location */}

                  <div className="experience-meta">

                    <span>
                      <FiCalendar />
                      {experience.duration}
                    </span>

                    <span>
                      <FiMapPin />
                      {experience.location}
                    </span>

                  </div>


                  {/* Description */}

                  <p className="experience-description">
                    {experience.description}
                  </p>


                  {/* Responsibilities */}

                  <div className="experience-responsibilities">

                    <h4>Key responsibilities</h4>

                    <ul>

                      {experience.responsibilities.map(
                        (responsibility) => (

                          <li key={responsibility}>

                            <FiCheckCircle />

                            <span>{responsibility}</span>

                          </li>

                        )
                      )}

                    </ul>

                  </div>


                  {/* Technologies */}

                  <div className="experience-technologies">

                    <h4>Tools & technologies</h4>

                    <div className="experience-tech-list">

                      {experience.stack.map((name) => {

                        const technology = technologies[name];

                        const TechIcon = technology.icon;

                        return (

                          <motion.div
                            className="experience-tech-tag"
                            key={name}
                            whileHover={
                              reduceMotion
                                ? {}
                                : { y: -4, scale: 1.05 }
                            }
                          >

                            <TechIcon
                              style={{
                                color: technology.color,
                              }}
                            />

                            <span>{name}</span>

                          </motion.div>

                        );

                      })}

                    </div>

                  </div>

                </div>

              </motion.article>

            );

          })}

        </div>

      </section>


      {/* =====================================
          PROFESSIONAL LEARNING
      ===================================== */}

      <section className="experience-learning">

        <div className="experience-section-heading">

          <p className="experience-label">
            Beyond technical skills
          </p>

          <h2>What I've gained.</h2>

          <p>
            Valuable lessons and capabilities developed
            throughout my professional journey.
          </p>

        </div>


        <div className="experience-learning-grid">

          {learnings.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.article
                className="experience-learning-card"
                key={item.title}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 25,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={
                  reduceMotion ? {} : { y: -6 }
                }
              >

                <div className="experience-learning-icon">
                  <Icon />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </motion.article>

            );

          })}

        </div>

      </section>


      {/* =====================================
          CONTACT CTA
      ===================================== */}

      <motion.section
        className="experience-cta"
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{ once: true }}
      >

        <div>

          <p className="experience-label">
            What's next?
          </p>

          <h2>
            Ready for the next challenge.
          </h2>

          <p>
            Open to opportunities in software development,
            UI/UX and cybersecurity where I can contribute,
            learn and continue growing professionally.
          </p>

        </div>

        <div className="experience-cta-buttons">

          <Link
            to="/contact"
            className="experience-primary-button"
          >
            Let's connect
            <FiArrowUpRight />
          </Link>

          <a
          href="/Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent"

        >
          Resume <FiArrowUpRight />
        </a>

        </div>

      </motion.section>

    </main>

  );

}
