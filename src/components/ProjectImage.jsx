import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function ProjectImage({ src, alt, caption }) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e) => { if (e.key === "Escape") setZoomed(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [zoomed])

  /* Lock body scroll when lightbox is open */
  useEffect(() => {
    document.body.style.overflow = zoomed ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [zoomed])

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <div
        onClick={() => !error && setZoomed(true)}
        style={{
          position: "relative",
          width: "100%",
          borderRadius: "12px",
          overflow: "hidden",
          background: "rgba(25,29,26,0.03)",
          border: "1px solid rgba(25,29,26,0.07)",
          boxShadow: "0 8px 28px rgba(25,29,26,0.05)",
          cursor: error ? "default" : "zoom-in",
          minHeight: loaded || error ? "auto" : "240px",
        }}
      >
        {/* Shimmer skeleton */}
        {!loaded && !error && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg,rgba(247,248,246,0.4) 0%,rgba(145,166,143,0.10) 50%,rgba(247,248,246,0.4) 100%)",
              backgroundSize: "200% 100%",
              animation: "skeletonShimmer 1.8s ease-in-out infinite",
            }}
          />
        )}

        {error ? (
          <div
            style={{
              padding: "3rem 1.5rem",
              textAlign: "center",
              color: "var(--color-text)",
              opacity: 0.4,
              fontFamily: "var(--font-body)",
              fontSize: "0.85rem",
            }}
          >
            Preview unavailable
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              objectFit: "contain",
              opacity: loaded ? 1 : 0,
              transition: "opacity 0.4s ease",
              transform: "translateZ(0)",
            }}
          />
        )}
      </div>

      {caption && (
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.75rem",
            color: "var(--color-text)",
            opacity: 0.5,
            letterSpacing: "0.01em",
            paddingLeft: "2px",
          }}
        >
          {caption} &middot; Click to expand
        </span>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomed(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200,
              background: "rgba(25,29,26,0.88)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(16px, 4vw, 48px)",
              cursor: "zoom-out",
            }}
          >
            <motion.img
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              src={src}
              alt={alt}
              style={{
                maxWidth: "96vw",
                maxHeight: "92vh",
                objectFit: "contain",
                borderRadius: "10px",
                boxShadow: "0 24px 72px rgba(0,0,0,0.5)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
