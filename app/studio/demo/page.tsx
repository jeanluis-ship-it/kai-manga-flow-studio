import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import './demo.css';

export const metadata: Metadata = {
  title: 'Anacaona · Monografía Editorial de MANGAI',
  description: 'Láminas de archivo y estudio de personaje de Anacaona: Flor de Guerra en papel Genkō y tinta Sumi.',
};

export default function DemoPage() {
  return (
    <main className="demo-book">
      <header className="demo-topbar">
        <nav className="demo-nav-group" aria-label="Navegación monográfica">
          <a href="/studio" className="demo-back-link">
            <ArrowLeft size={14} strokeWidth={1.75} />
            <span>MANGAI Studio</span>
          </a>
          <a href="/" className="demo-nav-link">
            Portada Editorial
          </a>
        </nav>
        <span className="demo-archive-tag">MONOGRAFÍA · ARCHIVO 01</span>
      </header>

      <section className="demo-hero">
        <div>
          <p className="demo-kicker">
            <span className="demo-kicker-dot" aria-hidden="true" />
            <span>QUISQUEYA · EDICIÓN DE ARCHIVO</span>
          </p>
          <h1>
            Anacaona
            <span>Flor de Guerra</span>
          </h1>
          <p className="demo-intro">
            En la costa de Quisqueya, Anacaona reconoce las primeras velas en el horizonte. Así toma forma su historia en MANGAI.
          </p>
        </div>

        <aside className="demo-hero-colophon" aria-label="Ficha técnica del tomo">
          <dl className="demo-spec-list">
            <div className="demo-spec-row">
              <dt>Formato</dt>
              <dd>Tankōbon B6 · RTL</dd>
            </div>
            <div className="demo-spec-row">
              <dt>Papel</dt>
              <dd>Genkō Ahuesado</dd>
            </div>
            <div className="demo-spec-row">
              <dt>Láminas</dt>
              <dd>02 Planchas Base</dd>
            </div>
          </dl>
          <a href="/studio?volume=anacaona-vol1" className="demo-cta-primary">
            Abrir Tomo en Studio
          </a>
        </aside>
      </section>

      <section className="demo-plates" aria-label="Planchas de estudio">
        <figure className="demo-plate">
          <a href="/demo/anacaona-cover.webp" className="demo-plate-frame">
            <img
              src="/demo/anacaona-cover.webp"
              alt="Anacaona sostiene una flor roja frente a la costa al amanecer"
              width="1280"
              height="720"
            />
          </a>
          <figcaption>
            <span className="demo-plate-caption-title">
              <span className="demo-plate-num">LÁMINA 01</span>
              <strong>Estudio de cubierta</strong>
            </span>
            <span className="demo-plate-spec">1280 × 720 · FLUX.1 Schnell · Color</span>
          </figcaption>
        </figure>

        <div className="demo-secondary-row">
          <figure className="demo-plate demo-character">
            <a href="/demo/anacaona-character.webp" className="demo-plate-frame">
              <img
                src="/demo/anacaona-character.webp"
                alt="Exploración de Anacaona en tinta, con cabello largo y vestido claro"
                width="768"
                height="768"
              />
            </a>
            <figcaption>
              <span className="demo-plate-caption-title">
                <span className="demo-plate-num">LÁMINA 02</span>
                <strong>Diseño de personaje</strong>
              </span>
              <span className="demo-plate-spec">768 × 768 · FLUX · Tinta y trama</span>
            </figcaption>
          </figure>

          <aside className="demo-plate-notes">
            <p className="demo-plate-notes-kicker">COLOFÓN VISUAL · CANON</p>
            <h2>Continuidad de línea Sumi</h2>
            <p>
              Las planchas base fijan el rostro, el cabello trenzado y el motivo carmesí de la flor antes de pasar a la retícula de viñetas B6 y al entintado por capas L0–L6.
            </p>
            <div className="demo-plate-notes-meta">
              ANACAONA-VOL1 · SEED-149201 · ABRE CADA LÁMINA PARA INSPECCIONARLA A RESOLUCIÓN NATIVA.
            </div>
          </aside>
        </div>
      </section>

      <footer className="demo-colophon">
        <span>Imágenes generadas previamente con MANGAI Studio. Abre cada ilustración para verla a tamaño completo.</span>
        <span className="demo-colophon-links">
          <span className="demo-colophon-mono">GENKŌ #F4F0E7 · SUMI #141316 · CARMESÍ #C8232C</span>
          <a href="/" className="demo-nav-link">Inicio</a>
          <a href="/studio" className="demo-nav-link">Studio</a>
        </span>
      </footer>
    </main>
  );
}
