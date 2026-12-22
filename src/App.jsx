import './App.css';

function App() {
  return (
    <div className="app-shell">
      {/* Barra superior estilo HUD */}
      <nav className="hud-navbar">
        <div className="hud-nav-left">
          <span className="hud-badge">PW2 // LAB 2026</span>
        </div>
        <div className="hud-nav-center">
          <span>GRUPO 01</span>
          <span>UPATECO</span>
          <span>REACT + VITE</span>
        </div>
        <div className="hud-nav-right">
          <span className="status-dot"></span>
          <span>UPLINK: ONLINE</span>
        </div>
      </nav>

      <main className="main-container">
        {/* Encabezado Hero */}
        <header className="hero">
          <p className="hero-kicker">SISTEMA DE GEOLOCALIZACIÓN // SALTA, ARGENTINA</p>
          <h1 className="hero-title">
            UPATecO
            <span className="highlight"> TERMINAL MAP</span>
            <span className="pixel-accent"></span>
          </h1>
          <p className="hero-subtitle">
            Laboratorio de Certificación — Programación Web II (Diciembre 2026).
            Visualización interactiva embebida de la sede central de la Universidad Provincial
            de Administración, Tecnología y Oficios.
          </p>
          <div className="hero-actions">
            <a href="#mapa-display" className="btn btn-primary">
              ▶ VER MAPA
            </a>
            <a
              href="https://maps.google.com/?q=UPATecO+Salta+Argentina"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              ABRIR EN MAPS
            </a>
          </div>
        </header>

        {/* Contenedor del Mapa */}
        <section id="mapa-display" className="display-section">
          <div className="display-header">
            <div>
              <p className="section-tag">01 // MAIN DISPLAY</p>
              <h2 className="section-title">TERMINAL DE UBICACIÓN INTERACTIVA</h2>
            </div>
            <div className="display-badges">
              <span className="badge-cyan">ESTADO: ACTIVO</span>
              <span className="badge-amber">GRUPO 01 // SEDE</span>
            </div>
          </div>

          <div className="hud-frame">
            {/* Esquinas decorativas */}
            <span className="corner top-left"></span>
            <span className="corner top-right"></span>
            <span className="corner bottom-left"></span>
            <span className="corner bottom-right"></span>

            <div className="frame-topbar">
              <span>UPATECO // CIUDAD EDUCATIVA</span>
              <span>SALTA, ARGENTINA</span>
            </div>

            <div className="map-wrapper">
              <iframe
                title="Ubicación Universidad UPATecO"
                src="https://maps.google.com/maps?q=UPATecO%20Universidad%20Provincial%20Salta&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="480"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      <footer className="hud-footer">
        <p>DESARROLLADO CON REACT // PROGRAMACIÓN WEB II — GRUPO 1</p>
      </footer>
    </div>
  );
}

export default App;