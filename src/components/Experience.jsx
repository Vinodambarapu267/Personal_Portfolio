import { motion } from "framer-motion"

const experiences = [
  {
    role: "Java Full Stack Intern",
    company: "Brainovision",
    period: "April 2025 – Present",
    technologies: ["Java", "Spring Boot", "MongoDB", "REST APIs", "MVC", "Spring Data JPA", "Hibernate", "Session Management", "Git", "Agile", "SLF4J", "JUnit", "Mockito"],
    achievements: [
      "Completed Java Full Stack training with hands-on Spring Boot project development",
      "Built REST API-based applications with MongoDB integration",
      "Implemented MVC architecture and session management for secure user authentication",
      "Used Git workflows for version control and Agile methodology for project planning",
      "Gained experience with SLF4J logging, JUnit and Mockito testing, and debugging",
      "Achieved 40% reduction in login failures through improved error handling and validation",
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Experience() {
  return (
    <section id="experience" style={{ background: "var(--color-background)" }}>
      <div className="section-inner">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.h2
            variants={fadeUp}
            className="section-heading"
            style={{ marginBottom: "2.5rem" }}
          >
            Experience
          </motion.h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {experiences.map((exp) => (
              <motion.div
                key={exp.company}
                variants={fadeUp}
                style={{
                  background: "rgba(247, 248, 246, 0.65)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-card)",
                  padding: "var(--card-padding)",
                }}
              >
                {/* Header row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "0.75rem",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        letterSpacing: "-0.01em",
                        color: "var(--color-text)",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.95rem",
                        fontWeight: 500,
                        color: "var(--color-accent)",
                      }}
                    >
                      {exp.company}
                    </span>
                  </div>
                </div>

                {/* Technologies */}
                <div style={{ marginBottom: "1.25rem" }}>
                  <h4
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--color-accent)",
                      marginBottom: "0.6rem",
                    }}
                  >
                    Technologies Used
                  </h4>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {exp.technologies.map(tech => (
                      <span key={tech} className="badge">{tech}</span>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h4
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--color-accent)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Key Learnings &amp; Outcomes
                  </h4>
                  <ul style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                    {exp.achievements.map((item, i) => (
                      <li
                        key={i}
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.925rem",
                          lineHeight: 1.65,
                          color: "var(--color-text)",
                          opacity: 0.82,
                          paddingLeft: "1.1rem",
                          position: "relative",
                        }}
                      >
                        <span
                          style={{
                            position: "absolute",
                            left: 0,
                            top: "0.55em",
                            width: "5px",
                            height: "5px",
                            borderRadius: "50%",
                            background: "var(--color-accent)",
                          }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
