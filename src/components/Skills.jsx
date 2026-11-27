import { motion } from "framer-motion"

const skillsData = {
  "Programming":          ["Java", "SQL", "HTML", "CSS", "JavaScript"],
  "Core Java":            ["OOP", "Encapsulation", "Inheritance", "Polymorphism", "Exception Handling", "Multithreading", "Generics", "Collections", "Lambda", "Design Patterns"],
  "Backend":              ["Spring Boot", "Spring MVC", "Spring Data JPA", "Spring Cloud", "Hibernate", "Servlets", "JSP", "JDBC"],
  "APIs & Architecture":  ["REST APIs", "Microservices", "MVC", "API Gateway", "Eureka", "OpenFeign", "Distributed Systems"],
  "Messaging":            ["Apache Kafka", "RabbitMQ"],
  "Databases":            ["MySQL", "MongoDB", "Oracle Database"],
  "Tools":                ["Git", "GitHub", "Maven", "Docker", "Postman", "IntelliJ IDEA", "Spring Tool Suite 4"],
  "Testing":              ["JUnit", "Mockito", "API Testing", "Debugging"],
  "Observability":        ["Zipkin", "Jaeger", "Distributed Tracing"],
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const card = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Skills() {
  return (
    <section id="skills" style={{ background: "var(--color-background)" }}>
      <div className="section-inner">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: "2.75rem" }}
        >
          <span className="eyebrow" style={{ display: "block", marginBottom: "0.5rem" }}>
            Expertise
          </span>
          <h2 className="section-heading">Technical Skills</h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {Object.entries(skillsData).map(([category, skills]) => (
            <motion.div
              key={category}
              variants={card}
              style={{
                background: "rgba(247, 248, 246, 0.65)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-card)",
                padding: "var(--card-padding)",
              }}
            >
              <h3
                className="eyebrow"
                style={{ display: "block", marginBottom: "0.9rem" }}
              >
                {category}
              </h3>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {skills.map(skill => (
                  <span key={skill} className="badge">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
