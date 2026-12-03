
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  FiMail,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiCheckCircle,
  FiAlertCircle,
  FiLoader,
  FiMessageCircle,
  FiBriefcase,
} from "react-icons/fi";

import "../styles/Contact.css";


/* =========================================
   CONTACT CONFIGURATION
========================================= */

const contactEmail = "vrao19750@gmail.com";
const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=Portfolio%20Enquiry`;

// Add your actual profile URLs here.
const githubUrl = "";
const linkedinUrl = "";

const initialForm = {
  name: "",
  email: "",
  title: "",
  message: "",
};


/* =========================================
   CONTACT COMPONENT
========================================= */

export default function Contact() {

  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState(initialForm);

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });


  /* =====================================
     HANDLE INPUT CHANGES
  ===================================== */

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status.type) {
      setStatus({
        type: "",
        message: "",
      });
    }

  };


  /* =====================================
     SEND EMAIL
  ===================================== */

  const handleSubmit = async (event) => {

    event.preventDefault();

    if (loading) return;

    setStatus({
      type: "",
      message: "",
    });

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID;

    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY;


    if (!serviceId || !templateId || !publicKey) {

      setStatus({
        type: "error",
        message:
          "Email service is not configured. Please contact me directly by email.",
      });

      return;

    }


    const templateParams = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      title: formData.title.trim(),
      message: formData.message.trim(),
      time: new Date().toLocaleString("en-IN"),
    };


    if (
      !templateParams.name ||
      !templateParams.email ||
      !templateParams.title ||
      !templateParams.message
    ) {

      setStatus({
        type: "error",
        message: "Please complete all the fields.",
      });

      return;

    }


    setLoading(true);

    try {

      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        {
          publicKey: publicKey,
        }
      );

      setStatus({
        type: "success",
        message:
          "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });

      setFormData(initialForm);

    } catch (error) {

      console.error("EmailJS error:", error);

      setStatus({
        type: "error",
        message:
          "Something went wrong while sending your message. Please try again or contact me directly by email.",
      });

    } finally {

      setLoading(false);

    }

  };


  /* =====================================
     PAGE CONTENT
  ===================================== */

  return (

    <main className="contact-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="contact-hero">

        <motion.div
          className="contact-hero-content"
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{ duration: 0.7 }}
        >

          <p className="contact-label">
            06 / Get in touch
          </p>

          <h1>
            Let's connect<span>.</span>
          </h1>

          <p className="contact-hero-description">
            Have an opportunity, a project in mind,
            or simply want to say hello?
            I'd love to hear from you.
          </p>

        </motion.div>


        {/* Animated Hero Visual */}

        <motion.div
          className="contact-hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          aria-hidden="true"
        >

          <div className="contact-orbit contact-orbit-outer" />

          <div className="contact-orbit contact-orbit-inner" />

          <div className="contact-visual-center">
            <FiMail />
          </div>

          <motion.div
            className="contact-floating contact-float-message"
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
            <FiMessageCircle />
          </motion.div>

          <motion.div
            className="contact-floating contact-float-send"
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
            <FiSend />
          </motion.div>

          <motion.div
            className="contact-floating contact-float-work"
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
            <FiBriefcase />
          </motion.div>

        </motion.div>

      </section>


      {/* =====================================
          CONTACT MAIN SECTION
      ===================================== */}

      <section className="contact-layout">

        {/* ===================================
            CONTACT INFORMATION
        =================================== */}

        <motion.div
          className="contact-information"
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : -20,
          }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
          }}
        >

          <p className="contact-label">
            Contact information
          </p>

          <h2>Get in touch.</h2>

          <p className="contact-info-description">
            I'm always interested in connecting with
            professionals, exploring new opportunities
            and discussing meaningful projects.
          </p>


          {/* Email Card */}

          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
          >

            <div className="contact-detail-icon">
              <FiMail />
            </div>

            <div className="contact-detail-text">

              <span>Email address</span>

              <h3>{contactEmail}</h3>

            </div>

            <FiArrowUpRight className="contact-detail-arrow" />

          </a>


          {/* Location Card */}

          <div className="contact-detail-card">

            <div className="contact-detail-icon">
              <FiMapPin />
            </div>

            <div className="contact-detail-text">

              <span>Based in</span>

              <h3>Vadodara, Gujarat, India</h3>

            </div>

          </div>


          {/* Availability Card */}

          <div className="contact-availability">

            <div className="contact-availability-heading">

              <span className="contact-status-dot" />

              <h3>Open to opportunities</h3>

            </div>

            <p>
              Currently exploring opportunities in
              software development, UI/UX development
              and cybersecurity.
            </p>

          </div>


        </motion.div>


        {/* ===================================
            CONTACT FORM
        =================================== */}

        <motion.div
          className="contact-form-card"
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : 20,
          }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.25,
          }}
        >

          <div className="contact-form-heading">

            <div className="contact-form-icon">
              <FiSend />
            </div>

            <h2>Send a message.</h2>

            <p>
              Fill in the details below and I'll
              get back to you as soon as possible.
            </p>

          </div>


          <form
            className="contact-form"
            onSubmit={handleSubmit}
            aria-busy={loading}
          >

            {/* Name */}

            <div className="contact-form-group">

              <label htmlFor="contact-name">
                Your name <span>*</span>
              </label>

              <input
                type="text"
                id="contact-name"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength={100}
                disabled={loading}
                required
              />

            </div>


            {/* Email */}

            <div className="contact-form-group">

              <label htmlFor="contact-email">
                Email address <span>*</span>
              </label>

              <input
                type="email"
                id="contact-email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={150}
                disabled={loading}
                required
              />

            </div>


            {/* Subject */}

            <div className="contact-form-group">

              <label htmlFor="contact-subject">
                Subject <span>*</span>
              </label>

              <input
                type="text"
                id="contact-subject"
                name="title"
                placeholder="Job opportunity, collaboration..."
                value={formData.title}
                onChange={handleChange}
                maxLength={150}
                disabled={loading}
                required
              />

            </div>


            {/* Message */}

            <div className="contact-form-group">

              <label htmlFor="contact-message">
                Your message <span>*</span>
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me a little about what you have in mind..."
                rows={6}
                value={formData.message}
                onChange={handleChange}
                maxLength={2000}
                disabled={loading}
                required
              />

              <span className="contact-character-count">
                {formData.message.length} / 2000
              </span>

            </div>


            {/* Success and Error Notifications */}

            <div aria-live="polite">

              <AnimatePresence>

                {status.message && (

                  <motion.div
                    className={`contact-notification ${status.type}`}
                    initial={{
                      opacity: 0,
                      y: reduceMotion ? 0 : -10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{ opacity: 0 }}
                  >

                    {status.type === "success"
                      ? <FiCheckCircle />
                      : <FiAlertCircle />
                    }

                    <p>{status.message}</p>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>


            {/* Submit Button */}

            <motion.button
              type="submit"
              className="contact-submit-button"
              disabled={loading}
              whileTap={
                reduceMotion || loading
                  ? {}
                  : { scale: 0.98 }
              }
            >

              {loading ? (

                <>
                  <FiLoader className="contact-spinner" />
                  Sending message...
                </>

              ) : (

                <>
                  Send message
                  <FiSend />
                </>

              )}

            </motion.button>


            <p className="contact-privacy-note">
              Your contact details will only be used
              to respond to your enquiry.
            </p>

          </form>

        </motion.div>

      </section>


      {/* =====================================
          BOTTOM SECTION
      ===================================== */}

      <motion.section
        className="contact-bottom"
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

        <p className="contact-label">
          Let's build something meaningful
        </p>

        <h2>
          Great things begin with a conversation.
        </h2>

        <p>
          Whether it's a professional opportunity,
          a collaboration or a new idea, feel free
          to reach out.
        </p>

        <a
  href={gmailUrl}
  target="_blank"
  rel="noopener noreferrer"
>
  {contactEmail}
  <FiArrowUpRight />
</a>

      </motion.section>

    </main>

  );

}
