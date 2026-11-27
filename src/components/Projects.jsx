import { motion } from "framer-motion"
import { projects } from "../data/projects"
import ProjectCard from "./ProjectCard"

export default function Projects() {
  return (
    <section id="projects" style={{ background: "var(--color-background)" }}>
      <div className="section-inner">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <span className="eyebrow" style={{ display: "block", marginBottom: "0.5rem" }}>
            Selected Work
          </span>
          <h2 className="section-heading">Featured Projects</h2>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
