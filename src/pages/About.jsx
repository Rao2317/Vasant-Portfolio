
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiCode,
  FiLayers,
  FiShield,
  FiArrowUpRight,
  FiMapPin,
  FiBookOpen,
} from "react-icons/fi";

import { LuGraduationCap } from "react-icons/lu";

const interests = [
  {
    icon: FiCode,
    title: "Software Development",
    description:
      "Building scalable, responsive and reliable web applications using modern technologies.",
  },
  {
    icon: FiLayers,
    title: "UI/UX Design",
    description:
      "Creating intuitive interfaces with a strong focus on usability and visual consistency.",
  },
  {
    icon: FiShield,
    title: "Cybersecurity",
    description:
      "Exploring network security, security fundamentals and secure application development.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-page">

      {/* Page Introduction */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-sm font-medium text-accent">
            02 / About me
          </p>

          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight text-ink sm:text-6xl lg:text-7xl">
            A developer with curiosity
            <span className="text-accent"> and purpose.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Passionate about technology, thoughtful design
            and creating secure digital experiences.
          </p>
        </motion.div>

      </section>

      {/* Personal Introduction */}
      <section className="border-y border-line bg-white">

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-3xl font-semibold tracking-tight">
              A little about me.
            </h2>

            <div className="space-y-5 text-base leading-8 text-muted">

              <p>
                I'm Vasant Rao, a Bachelor of Computer
                Applications graduate with professional
                experience in software development and
                UI/UX design.
              </p>

              <p>
                My journey in technology began with a
                curiosity about how digital products work.
                Over time, that curiosity developed into
                a passion for building functional,
                intuitive and meaningful applications.
              </p>

              <p>
                With experience in React, JavaScript,
                Node.js and modern interface development,
                I enjoy transforming ideas into practical
                digital solutions.
              </p>

              <p>
                I am also expanding my knowledge of
                cybersecurity, with a focus on security
                fundamentals and building safer applications.
              </p>

            </div>

            <div className="mt-7 flex items-center gap-3 text-sm text-muted">
              <FiMapPin className="text-lg text-accent" />
              Vadodara, Gujarat, India
            </div>

            <Link
              to="/experience"
              className="mt-8 inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-accent"
            >
              Explore my experience
              <FiArrowUpRight />
            </Link>

          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center"
          >

            <div className="w-full rounded-2xl border border-line bg-page p-8 sm:p-10">

              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-accent-soft">
                <LuGraduationCap className="text-3xl text-accent" />
              </div>

              <p className="mb-3 text-sm font-medium text-accent">
                Educational background
              </p>

              <h3 className="text-2xl font-semibold leading-snug tracking-tight">
                Bachelor of Computer Applications
              </h3>

              <p className="mt-4 leading-7 text-muted">
                The Maharaja Sayajirao University of Baroda
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">

                <div>
                  <p className="mb-2 text-sm text-muted">
                    Duration
                  </p>

                  <p className="text-xl font-semibold">
                    2020 – 2023
                  </p>
                </div>

                <div>
                  <p className="mb-2 text-sm text-muted">
                    CGPA
                  </p>

                  <p className="text-xl font-semibold">
                    7.5 / 10
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* Professional Interests */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">

        <p className="mb-4 text-sm font-medium text-accent">
          2.1 / What I do
        </p>

        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          My areas of interest.
        </h2>

        <p className="mt-4 max-w-xl leading-7 text-muted">
          Three areas that shape my approach to technology
          and professional growth.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {interests.map((item, index) => {

            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-line bg-white p-8 transition-shadow hover:shadow-lg"
              >

                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-accent-soft">
                  <Icon className="text-2xl text-accent" />
                </div>

                <h3 className="mb-4 text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-muted">
                  {item.description}
                </p>

              </motion.article>
            );
          })}

        </div>

      </section>

      {/* Career Objective */}
      <section className="border-t border-line bg-accent-soft">

        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

            <div className="max-w-3xl">

              <FiBookOpen className="mb-5 text-3xl text-accent" />

              <h2 className="text-3xl font-semibold tracking-tight">
                Always learning. Always evolving.
              </h2>

              <p className="mt-5 leading-8 text-muted">
                My goal is to continuously improve my
                technical skills, contribute to meaningful
                projects and grow as a professional in
                software development and cybersecurity.
              </p>

            </div>

            <Link
              to="/skills"
              className="inline-flex shrink-0 items-center justify-center gap-3 self-start rounded-lg bg-ink px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-accent md:self-center"
            >
              Explore my skills
              <FiArrowUpRight />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
