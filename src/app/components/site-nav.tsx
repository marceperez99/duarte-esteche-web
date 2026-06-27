"use client";

import { useEffect, useState } from "react";
import styles from "../site.module.css";

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.navVisible : ""}`}>
      <div className={styles.navInner}>
        <a href="#hero" className={styles.brand}>
          <span className={styles.brandMark}>DDE</span>
          <span className={styles.brandText}>
            <span className={styles.brandName}>DUARTE ESTECHE &amp; GIMÉNEZ</span>
            <span className={styles.brandSub}>Abogados y Asociados</span>
          </span>
        </a>
        <nav className={styles.navLinks}>
          <a href="#servicios" className={styles.navLink}>
            Servicios
          </a>
          <a href="#nosotros" className={styles.navLink}>
            Nosotros
          </a>
          <a href="#contacto" className={styles.navLink}>
            Contacto
          </a>
          <a href="#contacto" className={styles.navCta}>
            Consultá Gratis
          </a>
        </nav>
      </div>
    </header>
  );
}
