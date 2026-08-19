import React from "react";
import ReactDOM from "react-dom/client";
import {
  ArrowRight,
  Check,
  Menu,
  ShieldCheck,
  Sparkles,
  Zap,
  X
} from "lucide-react";
import "./styles.css";

const features = [
  {
    icon: Zap,
    title: "Más rápido",
    text: "Reduce tareas manuales y llega a tus objetivos con menos pasos."
  },
  {
    icon: ShieldCheck,
    title: "Seguro",
    text: "Diseñado pensando en la protección de tu información y tu operación."
  },
  {
    icon: Sparkles,
    title: "Simple",
    text: "Una experiencia clara para que puedas empezar sin complicaciones."
  }
];

const benefits = [
  "Configuración sencilla",
  "Información en tiempo real",
  "Experiencia pensada para equipos",
  "Soporte cuando lo necesitas"
];

function App() {
  const [open, setOpen] = React.useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <div className="app">
      <header className="header">
        <nav className="nav container">
          <a className="logo" href="#inicio" onClick={closeMenu}>
            <span className="logo-mark">A</span>
            <span>Producto A</span>
          </a>

          <div className={`nav-links ${open ? "nav-links-open" : ""}`}>
            <a href="#producto" onClick={closeMenu}>Producto</a>
            <a href="#beneficios" onClick={closeMenu}>Beneficios</a>
            <a href="#como-funciona" onClick={closeMenu}>Cómo funciona</a>
            <a href="#contacto" onClick={closeMenu}>Contacto</a>
            <a className="nav-cta" href="#contacto" onClick={closeMenu}>Comenzar</a>
          </div>

          <button
            className="menu-button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                La nueva forma de hacerlo
              </div>

              <h1>
                Haz más.
                <span> Complica menos.</span>
              </h1>

              <p className="hero-text">
                Producto A te ayuda a simplificar tu operación, ahorrar tiempo
                y concentrarte en lo que realmente importa.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#contacto">
                  Quiero conocerlo <ArrowRight size={18} />
                </a>
                <a className="button button-secondary" href="#producto">
                  Ver cómo funciona
                </a>
              </div>

              <div className="hero-proof">
                <div className="avatars">
                  <span>JD</span>
                  <span>AM</span>
                  <span>CR</span>
                </div>
                <div>
                  <strong>+1.000 usuarios</strong>
                  <small>ya confían en Producto A</small>
                </div>
              </div>
            </div>

            <div className="hero-visual" aria-label="Vista previa del producto">
              <div className="dashboard">
                <div className="dashboard-top">
                  <div className="window-dots">
                    <i /><i /><i />
                  </div>
                  <span>Producto A</span>
                  <div className="user-chip">DS</div>
                </div>

                <div className="dashboard-body">
                  <aside className="dashboard-sidebar">
                    <div className="side-active" />
                    <div /><div /><div /><div />
                  </aside>

                  <div className="dashboard-main">
                    <div className="dashboard-heading">
                      <div>
                        <small>Resumen</small>
                        <h3>Hola, usuario 👋</h3>
                      </div>
                      <div className="date-chip">Hoy</div>
                    </div>

                    <div className="metric-grid">
                      <div className="metric-card">
                        <small>Resultado</small>
                        <strong>84.2%</strong>
                        <span className="positive">↑ 12.4%</span>
                      </div>
                      <div className="metric-card">
                        <small>Operaciones</small>
                        <strong>1,248</strong>
                        <span className="positive">↑ 8.1%</span>
                      </div>
                    </div>

                    <div className="chart-card">
                      <div className="chart-header">
                        <div>
                          <small>Actividad</small>
                          <strong>Rendimiento</strong>
                        </div>
                        <span>Últimos 7 días</span>
                      </div>
                      <div className="chart">
                        <div className="chart-grid"><i /><i /><i /><i /></div>
                        <svg viewBox="0 0 500 150" preserveAspectRatio="none">
                          <path
                            d="M0,118 C35,110 50,122 80,98 S130,84 155,96 S190,70 220,76 S255,91 280,63 S330,45 350,61 S390,82 415,52 S460,39 500,18"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="producto" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">Producto</span>
              <h2>Todo lo que necesitas, en un solo lugar.</h2>
              <p>
                Una experiencia creada para eliminar fricción y ayudarte a
                trabajar de una manera más inteligente.
              </p>
            </div>

            <div className="feature-grid">
              {features.map(({ icon: Icon, title, text }) => (
                <article className="feature-card" key={title}>
                  <div className="feature-icon"><Icon size={22} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a href="#contacto">Saber más <ArrowRight size={16} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="section section-soft">
          <div className="container benefit-grid">
            <div className="benefit-visual">
              <div className="floating-card card-top">
                <div className="mini-icon"><Check size={16} /></div>
                <div><strong>Proceso completado</strong><small>Hace un momento</small></div>
              </div>
              <div className="benefit-panel">
                <span className="section-label">Más control</span>
                <h3>Menos trabajo operativo. Más tiempo para crecer.</h3>
                <div className="progress">
                  <div className="progress-bar" />
                </div>
                <div className="progress-label"><span>Eficiencia</span><strong>92%</strong></div>
              </div>
              <div className="floating-card card-bottom">
                <span className="check-circle"><Check size={15} /></span>
                Automatización activa
              </div>
            </div>

            <div className="benefit-content">
              <span className="section-label">Beneficios</span>
              <h2>Construido para que tu equipo avance.</h2>
              <p>
                Producto A centraliza lo importante y convierte procesos
                complejos en una experiencia clara y fácil de usar.
              </p>

              <ul className="benefit-list">
                {benefits.map((benefit) => (
                  <li key={benefit}>
                    <span><Check size={15} /></span>
                    {benefit}
                  </li>
                ))}
              </ul>

              <a className="text-link" href="#contacto">
                Descubre Producto A <ArrowRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="section-label">Cómo funciona</span>
              <h2>Empieza en tres pasos.</h2>
            </div>

            <div className="steps">
              <div className="step">
                <span>01</span>
                <div><h3>Configura</h3><p>Adapta Producto A a las necesidades de tu operación.</p></div>
              </div>
              <div className="step">
                <span>02</span>
                <div><h3>Conecta</h3><p>Integra la información que ya utilizas en tu día a día.</p></div>
              </div>
              <div className="step">
                <span>03</span>
                <div><h3>Avanza</h3><p>Obtén visibilidad y empieza a tomar mejores decisiones.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="cta-section">
          <div className="container">
            <div className="cta-card">
              <div>
                <span className="section-label">¿Listo para empezar?</span>
                <h2>Lleva tu operación al siguiente nivel.</h2>
                <p>Cuéntanos qué necesitas y descubre cómo Producto A puede ayudarte.</p>
              </div>
              <a className="button button-light" href="mailto:hola@productoa.com">
                Hablar con nosotros <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="logo" href="#inicio">
            <span className="logo-mark">A</span>
            <span>Producto A</span>
          </a>
          <span>© 2026 Producto A. Todos los derechos reservados.</span>
        </div>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><App /></React.StrictMode>
);