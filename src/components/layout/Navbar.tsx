import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Command,
  Compass,
  Menu,
  Moon,
  Sun,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { MOTION_EASE, NAV_SECTIONS } from '../../config/motion';
import { PROFILE } from '../../data/profile';
import { useApp } from '../../context/AppContext';
import { Magnetic } from '../ui/Magnetic';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    architectMode,
    toggleArchitectMode,
    activeSection,
    scrollToSection,
    setCommandPaletteOpen,
    setCursor,
    resetCursor,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      if (y > 220 && y > lastY + 8 && !mobileOpen) {
        setHidden(true);
      } else if (y < lastY - 6 || y < 120) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      <header
        className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''} ${
          hidden ? 'site-nav--hidden' : ''
        }`}
        data-arch-label="<Navbar />"
      >
        <div className="site-nav-inner">
          {/* Custom Geometric AH Monogram */}
          <Magnetic strength={0.2}>
            <a
              href="#accueil"
              className="nav-brand"
              aria-label="Ayman HMIMDI — Retour à l'accueil"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('accueil');
              }}
            >
              <span className="nav-monogram" aria-hidden="true">
                <svg viewBox="0 0 40 28" width="32" height="22">
                  <path
                    d="M2 25L9.8 3H13.4L19.4 25H15.6L14.4 19.8H8.2L6.8 25H2ZM9.2 16.5H13.6L11.6 8.2L9.2 16.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M21.8 3H25.5V12.2H32.2V3H36V25H32.2V15.5H25.5V25H21.8V3Z"
                    fill="var(--accent-luminous)"
                  />
                </svg>
              </span>
              <span className="nav-brand-text">
                <span className="nav-brand-name">Ayman HMIMDI</span>
                <span className="nav-brand-meta">IRC · LYON</span>
              </span>
            </a>
          </Magnetic>

          {/* Desktop Navigation Links */}
          <nav className="nav-links" aria-label="Navigation principale">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  onMouseEnter={() => setCursor({ variant: 'pointer', label: '' })}
                  onMouseLeave={resetCursor}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  <span className="nav-link-text">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-indicator"
                      transition={MOTION_EASE.springSnappy}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions: Architect Mode, Command Palette, Theme Toggle, Mobile Burger */}
          <div className="nav-actions">
            <button
              type="button"
              className={`nav-icon-btn nav-arch-btn ${architectMode ? 'is-active' : ''}`}
              onClick={toggleArchitectMode}
              onMouseEnter={() => setCursor({ variant: 'pointer', label: 'Plans' })}
              onMouseLeave={resetCursor}
              aria-label="Activer ou désactiver le mode Architecte"
              aria-pressed={architectMode}
              title="Mode Architecte (wireframe & grille)"
            >
              <Compass size={16} />
              <span className="nav-btn-tag">ARCH</span>
            </button>

            <button
              type="button"
              className="nav-cmd-btn"
              onClick={() => setCommandPaletteOpen(true)}
              onMouseEnter={() => setCursor({ variant: 'pointer', label: 'Cmd' })}
              onMouseLeave={resetCursor}
              aria-label="Ouvrir la palette de commandes (Ctrl+K)"
              title="Palette de commandes (Ctrl+K)"
            >
              <Command size={14} />
              <span>K</span>
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={handleThemeClick}
              onMouseEnter={() => setCursor({ variant: 'pointer', label: 'Thème' })}
              onMouseLeave={resetCursor}
              aria-label={theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'}
              title={theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              type="button"
              className="nav-mobile-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Cascading Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: MOTION_EASE.expoOut }}
          >
            <div className="mobile-drawer-inner">
              <div className="mobile-drawer-top">
                <span className="mono-label">NAVIGATION // 00–05</span>
                <button
                  type="button"
                  className="nav-icon-btn"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fermer le menu mobile"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="mobile-drawer-links" aria-label="Menu mobile">
                {NAV_SECTIONS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`mobile-drawer-link ${
                      activeSection === item.id ? 'is-active' : ''
                    }`}
                    initial={{ y: 36, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.1 + idx * 0.055,
                      duration: 0.55,
                      ease: MOTION_EASE.expoOut,
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                  >
                    <span className="mono-label">{item.index}</span>
                    <span>{item.label}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="mobile-drawer-footer">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFilename}
                  className="mobile-drawer-ext"
                >
                  Télécharger mon CV <ArrowUpRight size={15} />
                </a>
                <div className="mobile-drawer-socials">
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setCommandPaletteOpen(true);
                    }}
                  >
                    Commandes
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
