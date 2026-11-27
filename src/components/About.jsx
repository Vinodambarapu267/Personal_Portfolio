import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

export default function About() {
  return (
    <section id="about" style={{ background: "var(--color-background)" }}>
      <div className="section-inner">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="section-heading"
            style={{ marginBottom: "2rem" }}
          >
            About
          </motion.h2>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            style={{
              maxWidth: "760px",
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              lineHeight: 1.8,
              color: "var(--color-text)",
              opacity: 0.82,
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
            }}
          >
            <p>
              I&apos;m a Java Full Stack Developer with a Bachelor&apos;s degree in Electronics &amp; Communication
              Engineering from Annamacharya Institute of Technology and Sciences, Kadapa. Currently based in
              Bengaluru, India, I focus on backend engineering and building scalable, maintainable software systems.
            </p>
            <p>
              My work centres on Java and object-oriented programming fundamentals, with hands-on experience
              building microservices architectures using Spring Boot, REST APIs, and service communication
              patterns. I&apos;m comfortable working with database-driven applications, implementing authentication
              and authorisation systems, and designing distributed systems with service discovery and API gateways.
            </p>
            <p>
              I value clean code, thorough testing, and collaborative development. My approach combines debugging
              rigour, maintainable design patterns, and an understanding of Agile development practices — whether
              implementing CRUD operations, managing transactional workflows, or setting up distributed tracing.
            </p>
            <p>
              As a fresher developer, I&apos;m eager to contribute to meaningful projects and grow alongside
              experienced engineering teams.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
