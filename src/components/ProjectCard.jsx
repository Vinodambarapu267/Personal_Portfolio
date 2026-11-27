import { motion } from "framer-motion"
import ProjectImage from "./ProjectImage"
import ProjectDetails from "./ProjectDetails"
import TechStack from "./TechStack"
import ArchitectureOverview from "./ArchitectureOverview"

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: "var(--color-glass)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-panel)",
        padding: "var(--card-padding)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        boxShadow: "0 16px 48px var(--color-shadow)",
      }}
    >
      {/* Project Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "1rem",
          marginBottom: "1.5rem",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.3rem" }}>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.2rem, 2.5vw, 1.65rem)",
                fontWeight: 700,
                letterSpacing: "-0.015em",
                color: "var(--color-text)",
                lineHeight: 1.25,
              }}
            >
              {project.name}
            </h3>
            {project.subtitle && (
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: "var(--color-text)",
                  background: "rgba(145, 166, 143, 0.14)",
                  border: "1px solid rgba(145, 166, 143, 0.28)",
                  padding: "3px 10px",
                  borderRadius: "100px",
                }}
              >
                {project.subtitle}
              </span>
            )}
          </div>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.82rem",
              fontWeight: 500,
              color: "var(--color-accent)",
              letterSpacing: "0.02em",
            }}
          >
            {project.date}
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.82rem",
                fontWeight: 600,
                padding: "9px 20px",
                borderRadius: "100px",
                background: "transparent",
                color: "var(--color-text)",
                border: "1.5px solid var(--color-border)",
                transition: "border-color 0.2s, color 0.2s",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                textDecoration: "none",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--color-accent)"; e.currentTarget.style.color = "var(--color-accent)" }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--color-border)"; e.currentTarget.style.color = "var(--color-text)" }}
            >
              Live Demo
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.82rem",
              fontWeight: 600,
              padding: "9px 20px",
              borderRadius: "100px",
              background: "var(--color-text)",
              color: "var(--color-background)",
              border: "1.5px solid var(--color-text)",
              cursor: "pointer",
              transition: "background 0.2s, border-color 0.2s",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              textDecoration: "none",
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--color-accent)"; e.currentTarget.style.borderColor = "var(--color-accent)" }}
            onMouseLeave={e => { e.currentTarget.style.background = "var(--color-text)"; e.currentTarget.style.borderColor = "var(--color-text)" }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>

      {/* Project Image */}
      <div style={{ marginBottom: "1.5rem" }}>
        <ProjectImage
          src={project.image}
          alt={project.imageAlt || project.name}
          caption={project.imageCaption}
        />
      </div>

      {/* Project Details */}
      <ProjectDetails
        description={project.description}
        problem={project.problem}
        approach={project.approach}
        features={project.features}
      />

      {/* Tech Stack */}
      <TechStack technologies={project.technologies} />

      {/* Architecture */}
      <ArchitectureOverview architecture={project.architecture} />
    </motion.article>
  )
}
