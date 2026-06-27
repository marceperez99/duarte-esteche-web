import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import SiteNav from "./components/site-nav";
import ContactForm from "./components/contact-form";
import styles from "./site.module.css";

const services: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: (
      <>
        <path d="M14 13.5 5 22" />
        <path d="m12.5 8 6.5 6.5" />
        <path d="M16.5 4 20 7.5l-5.5 5.5L11 9.5z" />
        <path d="M3 21h7" />
      </>
    ),
    title: "Cobranzas Judiciales y Extrajudiciales",
    desc: "Recuperación efectiva de deudas mediante gestiones extrajudiciales y acciones ante tribunales.",
  },
  {
    icon: (
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M9 13h6" />
        <path d="M9 17h4" />
      </>
    ),
    title: "Contratos y Notificaciones",
    desc: "Redacción, revisión y notificación de contratos con seguridad jurídica en cada acuerdo.",
  },
  {
    icon: (
      <>
        <path d="M12 3v18" />
        <path d="M7 7h10" />
        <path d="m5 7-3 7h6z" />
        <path d="m19 7-3 7h6z" />
        <path d="M8 21h8" />
      </>
    ),
    title: "Procesos Legales y Judiciales",
    desc: "Representación y patrocinio en juicios civiles, comerciales y administrativos.",
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z" strokeWidth="1.2" />
        <path d="M12 4.5v1.5M12 18v1.5" />
      </>
    ),
    title: "Registro de Marcas",
    desc: "Protección de tu marca: solicitud, registro y defensa de la propiedad intelectual.",
  },
  {
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M3 20v-1.5a4.5 4.5 0 0 1 4.5-4.5h3a4.5 4.5 0 0 1 4.5 4.5V20" />
        <path d="M16 14a3.5 3.5 0 0 1 5 3.2V20" />
      </>
    ),
    title: "Derecho de Familia",
    desc: "Divorcios, alimentos, régimen de visitas y sucesiones con trato humano y discreto.",
  },
  {
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
      </>
    ),
    title: "Asesoría a Inversores Extranjeros",
    desc: "Acompañamiento legal para constituir y operar negocios en Paraguay con confianza.",
  },
];

const process = [
  {
    num: "1",
    title: "Consulta gratuita",
    desc: "Analizamos tu situación sin costo y te decimos con honestidad cómo podemos ayudarte.",
  },
  {
    num: "2",
    title: "Estrategia legal",
    desc: "Definimos un plan a tu medida, con plazos y objetivos claros para tu caso.",
  },
  {
    num: "3",
    title: "Representación y seguimiento",
    desc: "Te representamos con rigor y te mantenemos informado en cada paso del proceso.",
  },
];

const whyUs = [
  { num: "01", text: "Experiencia y compromiso con cada caso" },
  { num: "02", text: "Respuesta ágil y personalizada" },
  { num: "03", text: "Conocimiento profundo del marco legal paraguayo" },
];

const values = [
  { num: "Ética", label: "en cada gestión" },
  { num: "Cercanía", label: "con cada cliente" },
  { num: "Rigor", label: "técnico y legal" },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <SiteNav />

      {/* ===== HERO ===== */}
      <section id="hero" className={styles.hero}>
        <div className={styles.heroImgWrap}>
          <Image
            src="/lady_justice.svg"
            alt="Dama de la justicia con balanza"
            fill
            priority
            className={styles.heroImg}
          />
        </div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroGlow} aria-hidden="true" />
        <div className={styles.heroFrame} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowLine} />
            </div>
            <h1 className={styles.heroTitle}>
              Duarte Esteche &amp; Giménez
              <br />
              <span className={styles.heroTitleSub}>Abogados y Asociados</span>
            </h1>
            <p className={styles.heroLede}>
              Estudio jurídico con experiencia en cobranzas, contratos, marcas y procesos legales en
              Paraguay.
            </p>
            <div className={styles.heroActions}>
              <a href="#contacto" className={styles.btnPrimary}>
                Consultá Gratis
              </a>
              <a href="#servicios" className={styles.btnGhost}>
                Conocé Nuestros Servicios
              </a>
            </div>
            <a href="tel:+595981413214" className={styles.heroPhone}>
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L20 13l2 5v3a1 1 0 0 1-1 1A17 17 0 0 1 4 5a1 1 0 0 1 1-1z" />
              </svg>
              <span>
                Llamanos: <strong className={styles.heroPhoneStrong}>0981 413 214</strong>
              </span>
            </a>
            <div className={styles.heroAudience}>Para personas y empresas en todo el Paraguay</div>
          </div>
        </div>
        <a href="#servicios" className={styles.scrollCue} aria-label="Desplazar">
          <svg
            width="16"
            height="24"
            viewBox="0 0 16 24"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.4"
          >
            <rect x="1" y="1" width="14" height="22" rx="7" />
            <path d="M8 6v4" strokeLinecap="round" />
          </svg>
        </a>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="servicios" className={styles.services}>
        <div className={styles.servicesWatermark} aria-hidden="true">
          Lex
        </div>
        <div className={styles.container}>
          <div className={`${styles.sectionHead} ${styles.reveal}`}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionEyebrowLine} />
              <span className={styles.eyebrowText}>Áreas de Práctica</span>
              <span className={styles.sectionEyebrowLine} />
            </div>
            <h2 className={styles.sectionTitleDark}>Nuestros Servicios</h2>
            <p className={styles.sectionLede}>
              Asesoramiento integral y representación legal con un enfoque cercano y profesional.
            </p>
          </div>
          <div className={styles.serviceGrid}>
            {services.map((s) => (
              <div key={s.title} className={`${styles.serviceCard} ${styles.reveal}`}>
                <svg
                  className={styles.serviceIcon}
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B2A4A"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {s.icon}
                </svg>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CÓMO TRABAJAMOS ===== */}
      <section id="proceso" className={styles.process}>
        <div className={styles.processInner}>
          <div className={`${styles.sectionHead} ${styles.reveal}`}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionEyebrowLine} />
              <span className={styles.eyebrowText}>Cómo Trabajamos</span>
              <span className={styles.sectionEyebrowLine} />
            </div>
            <h2 className={styles.sectionTitleDark}>Un proceso claro, sin incertidumbre</h2>
            <p className={styles.sectionLede}>
              Desde la primera consulta hasta la resolución, sabés exactamente qué esperar en cada
              etapa.
            </p>
          </div>
          <div className={styles.processGrid}>
            <div className={styles.processLine} aria-hidden="true" />
            {process.map((p) => (
              <div key={p.num} className={`${styles.processStep} ${styles.reveal}`}>
                <div className={styles.processNum}>{p.num}</div>
                <h3 className={styles.processTitle}>{p.title}</h3>
                <p className={styles.processDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY US / TRUST ===== */}
      <section className={styles.why}>
        <div className={styles.whyWatermark} aria-hidden="true">
          Justitia
        </div>
        <div className={styles.whyContainer}>
          <div className={`${styles.whyHead} ${styles.reveal}`}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionEyebrowLine} />
              <span className={styles.eyebrowText}>Por Qué Elegirnos</span>
              <span className={styles.sectionEyebrowLine} />
            </div>
            <h2 className={styles.whyTitle}>Compromiso que se traduce en resultados</h2>
          </div>
          <div className={`${styles.whyPanel} ${styles.reveal}`}>
            {whyUs.map((item, i) => (
              <Fragment key={item.num}>
                {i > 0 && <div className={styles.whyDivider} />}
                <div className={styles.whyItem}>
                  <div className={styles.whyNum}>{item.num}</div>
                  <h3 className={styles.whyText}>{item.text}</h3>
                </div>
              </Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section id="nosotros" className={styles.about}>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutImgWrap}>
            <div className={styles.aboutFrame} aria-hidden="true" />
            <div
              className={styles.aboutImg}
              role="img"
              aria-label="Foto: abogados en el escritorio del estudio"
            />
          </div>
          <div className={`${styles.aboutBody} ${styles.reveal}`}>
            <span className={styles.aboutEyebrow}>El Estudio</span>
            <h2 className={styles.aboutTitle}>Quiénes Somos</h2>
            <span className={styles.aboutRule} />
            <p className={styles.aboutText}>
              Duarte Esteche &amp; Giménez es un estudio jurídico paraguayo dedicado a brindar
              soluciones legales claras, estratégicas y efectivas. Acompañamos a personas y empresas
              en cada etapa de sus asuntos legales, con un trato cercano y absoluta
              confidencialidad.
            </p>
            <p className={`${styles.aboutText} ${styles.aboutTextLast}`}>
              Nuestra misión es defender los intereses de quienes confían en nosotros, combinando
              rigor técnico, ética profesional y un profundo conocimiento del marco legal paraguayo.
            </p>
            <div className={styles.aboutStats}>
              {values.map((v) => (
                <div key={v.num}>
                  <div className={styles.statNum}>{v.num}</div>
                  <div className={styles.statLabel}>{v.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contacto" className={styles.contact}>
        <div className={styles.contactWatermark} aria-hidden="true">
          DDE
        </div>
        <div className={styles.contactContainer}>
          <div className={`${styles.contactHead} ${styles.reveal}`}>
            <div className={styles.sectionEyebrow}>
              <span className={styles.sectionEyebrowLine} />
              <span className={styles.eyebrowText}>Contacto</span>
              <span className={styles.sectionEyebrowLine} />
            </div>
            <h2 className={styles.contactTitle}>¿Necesitás asesoramiento legal?</h2>
            <p className={styles.contactLede}>
              Escribinos y un profesional del estudio se pondrá en contacto a la brevedad.
            </p>
            <div className={styles.contactBadge}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span className={styles.contactBadgeText}>Respondemos en menos de 24 horas</span>
            </div>
          </div>

          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <div className={styles.infoRow}>
                <span className={styles.infoIcon}>
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <div>
                  <div className={styles.infoLabel}>Email</div>
                  <div className={styles.infoValue}>duarteestecheyasoc@gmail.com</div>
                </div>
              </div>
              <div className={styles.infoRow}>
                <span className={styles.infoIcon}>
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L20 13l2 5v3a1 1 0 0 1-1 1A17 17 0 0 1 4 5a1 1 0 0 1 1-1z" />
                  </svg>
                </span>
                <div>
                  <div className={styles.infoLabel}>Teléfono</div>
                  <div className={styles.infoValue}>
                    <a href="tel:+595981413214" className={styles.infoLink}>
                      0981 413 214
                    </a>{" "}
                    ·{" "}
                    <a href="tel:+595981238155" className={styles.infoLink}>
                      0981 238 155
                    </a>
                  </div>
                </div>
              </div>
              <div className={styles.infoDivider} />
              <a
                href="https://wa.me/595981413214"
                target="_blank"
                rel="noopener"
                className={styles.waBtn}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B2A4A">
                  <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3c-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.2.7 3 .6.5 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1-.1-.1-.2-.2-.4-.3z" />
                </svg>
                Escribinos por WhatsApp
              </a>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerTop}>
            <div className={styles.footerBrand}>
              <span className={styles.footerMark}>DDE</span>
              <span className={styles.footerBrandText}>
                <span className={styles.brandName}>DUARTE ESTECHE &amp; GIMÉNEZ</span>
                <span className={styles.brandSub}>Abogados y Asociados</span>
              </span>
            </div>
            <nav className={styles.footerNav}>
              <a href="#servicios" className={styles.footerLink}>
                Servicios
              </a>
              <a href="#nosotros" className={styles.footerLink}>
                Nosotros
              </a>
              <a href="#contacto" className={styles.footerLink}>
                Contacto
              </a>
            </nav>
            <div className={styles.footerSocial}>
              <a href="#" aria-label="Instagram" className={styles.socialLink}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B8BCC4"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="#B8BCC4" stroke="none" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook" className={styles.socialLink}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#B8BCC4">
                  <path d="M14 9h3V6h-3a4 4 0 0 0-4 4v2H7v3h3v6h3v-6h2.5l.5-3H13v-2a1 1 0 0 1 1-1z" />
                </svg>
              </a>
            </div>
          </div>
          <p className={styles.copy}>
            © 2026 Duarte Esteche &amp; Giménez — Abogados y Asociados. Todos los derechos
            reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
