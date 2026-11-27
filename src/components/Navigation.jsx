import { useState, useEffect, useRef } from "react"

const navLinks = [
  { label: "Home",       href: "#home" },
  { label: "About",      href: "#about" },
  { label: "Skills",     href: "#skills" },
  { label: "Projects",   href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education",  href: "#education" },
  { label: "Contact",    href: "#contact" },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState("#home")
  const menuRef = useRef(null)

  /* Scroll-spy: highlight active section */
  useEffect(() => {
    const ids = navLinks.map(l => l.href.slice(1))
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      const scrollY = window.scrollY + 96
      let current = "#home"
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollY) current = "#" + id
      }
      setActive(current)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  /* Close menu on outside click */
  useEffect(() => {
    if (!menuOpen) return
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [menuOpen])

  /* Close menu on resize to desktop */
  useEffect(() => {
    const handler = () => { if (window.innerWidth > 768) setMenuOpen(false) }
    window.addEventListener("resize", handler)
    return () => window.removeEventListener("resize", handler)
  }, [])

  const handleNav = (href) => { setMenuOpen(false) }

  const linkBase = {
    fontFamily: "var(--font-body)",
    fontSize: "0.875rem",
    fontWeight: 400,
    letterSpacing: "0.01em",
    transition: "color 0.2s, opacity 0.2s",
    textDecoration: "none",
    cursor: "pointer",
  }

  return (
    <header
      ref={menuRef}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 100,
        height: "var(--nav-height)",
        display: "flex",
        alignItems: "center",
        padding: "0 var(--page-gutter)",
        transition: "background 0.35s, box-shadow 0.35s",
        background: scrolled ? "rgba(247,248,246,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(120%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(120%)" : "none",
        boxShadow: scrolled ? "0 1px 0 rgba(25,29,26,0.07)" : "none",
      }}
    >
      {/* Logo */}
      <a
        href="#home"
        aria-label="Ambarapu Vinod — Home"
        onClick={() => handleNav("#home")}
        style={{ display: "inline-flex", alignItems: "center", marginRight: "auto", lineHeight: 0 }}
      >
        <svg width="38" height="26" viewBox="0 0 44 30" fill="none" aria-hidden="true">
          <path d="M3 27L13.5 3H18.5L29 27H23.6L21.2 21.2H10.8L8.4 27H3ZM12.5 16.8H19.5L16 8.4L12.5 16.8Z" fill="#191D1A"/>
          <path d="M23 3H28.4L33.5 18.5L39.6 3H44L35.8 27H31L23 3Z" fill="#91A68F"/>
        </svg>
      </a>

      {/* Desktop nav */}
      <nav
        className="desktop-nav"
        style={{ display: "flex", gap: "1.75rem", alignItems: "center" }}
        aria-label="Main navigation"
      >
        {navLinks.map((link) => {
          const isActive = active === link.href
          return (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNav(link.href)}
              style={{
                ...linkBase,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "var(--color-accent)" : "var(--color-text)",
                opacity: isActive ? 1 : 0.72,
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.color = "var(--color-text)" }}
              onMouseLeave={e => {
                e.currentTarget.style.opacity = isActive ? "1" : "0.72"
                e.currentTarget.style.color = isActive ? "var(--color-accent)" : "var(--color-text)"
              }}
            >
              {link.label}
            </a>
          )
        })}

        <a
          href="/Ambarapu_Vinod_Resume.pdf"
          download
          style={{
            ...linkBase,
            fontSize: "0.8rem",
            fontWeight: 600,
            color: "var(--color-background)",
            background: "var(--color-text)",
            padding: "8px 20px",
            borderRadius: "100px",
            letterSpacing: "0.03em",
            opacity: 1,
            transition: "background 0.2s, color 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "var(--color-accent)" }}
          onMouseLeave={e => { e.currentTarget.style.background = "var(--color-text)" }}
        >
          Resume
        </a>
      </nav>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        className="mobile-menu-btn"
        style={{
          display: "none",
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: "8px",
          flexDirection: "column",
          gap: "5px",
        }}
      >
        {[0, 1, 2].map(i => (
          <span
            key={i}
            style={{
              display: "block",
              width: "22px",
              height: "2px",
              background: "var(--color-text)",
              borderRadius: "2px",
              transition: "transform 0.3s, opacity 0.3s",
              transform: menuOpen
                ? i === 0 ? "translateY(7px) rotate(45deg)"
                : i === 2 ? "translateY(-7px) rotate(-45deg)"
                : "none"
                : "none",
              opacity: menuOpen && i === 1 ? 0 : 1,
            }}
          />
        ))}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          role="dialog"
          aria-label="Mobile navigation"
          style={{
            position: "fixed",
            top: "var(--nav-height)",
            left: 0, right: 0,
            background: "rgba(247,248,246,0.97)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding: "1.25rem var(--page-gutter) 1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.1rem",
            borderBottom: "1px solid var(--color-border)",
            boxShadow: "0 8px 32px var(--color-shadow)",
          }}
        >
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNav(link.href)}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1rem",
                fontWeight: active === link.href ? 600 : 500,
                color: active === link.href ? "var(--color-accent)" : "var(--color-text)",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="/Ambarapu_Vinod_Resume.pdf"
            download
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "var(--color-background)",
              background: "var(--color-text)",
              padding: "11px 24px",
              borderRadius: "100px",
              textAlign: "center",
              marginTop: "0.4rem",
            }}
          >
            Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
