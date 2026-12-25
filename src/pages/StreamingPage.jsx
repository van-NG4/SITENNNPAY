import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import BrandShowcase from '../components/BrandShowcase';
import { MOTION_EASE, Reveal } from '../components/MotionPrimitives';

export default function StreamingPage({ services, onAddToCart }) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const allStreaming = services.filter((s) => s.category === 'streaming');

  const filtered = allStreaming.filter((s) => {
    if (filter === 'all') return true;
    return s.availability === filter;
  });

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <Reveal>
            <h1>Le divertissement que vous aimez, à portée de main.</h1>
            <p>
              Retrouvez vos univers de films, séries, musique et télévision dans un catalogue pensé pour vous.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Composition éditoriale à dimensions variées */}
      <section className="section section-white" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="streaming-editorial-grid">
            {/* Grande zone Cinéma & Séries */}
            <motion.article
              className="stream-panel stream-panel-cinema"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
            >
              <div>
                <span className="badge" style={{ background: 'rgba(213,173,88,0.18)', color: '#F3DFAE', marginBottom: '1rem' }}>
                  Films &amp; séries
                </span>
                <h3>Cinéma à la demande</h3>
                <p>
                  Productions originales, blockbusters et catalogues familiaux référencés sous réserve de confirmation
                  des droits de distribution.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="stream-logo-pill">
                  <img src="/assets/brands/netflix.svg" alt="Netflix" width={92} height={25} style={{ height: '22px' }} translate="no" />
                </span>
                <span className="stream-logo-pill">
                  <img src="/assets/brands/prime-video.svg" alt="Prime Video" width={96} height={30} style={{ height: '28px' }} translate="no" />
                </span>
                <span className="stream-logo-pill">
                  <img src="/assets/brands/disney-plus.svg" alt="Disney+" width={74} height={40} style={{ height: '38px' }} translate="no" />
                </span>
              </div>
            </motion.article>

            {/* Zone Musique & Vidéo */}
            <motion.article
              className="stream-panel stream-panel-audio"
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: MOTION_EASE }}
            >
              <div>
                <span className="badge badge-success mb-2">Musique &amp; vidéo</span>
                <h3 style={{ fontSize: '1.42rem', marginBottom: '0.45rem' }}>Sans publicité, partout</h3>
                <p className="text-muted" style={{ fontSize: '0.92rem' }}>
                  Playlists, podcasts et lecture en arrière-plan selon les formules éligibles.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="stream-logo-pill">
                  <img src="/assets/brands/spotify.svg" alt="Spotify" width={98} height={30} style={{ height: '26px' }} translate="no" />
                </span>
                <span className="stream-logo-pill">
                  <img src="/assets/brands/youtube-premium.svg" alt="YouTube Premium" width={118} height={24} style={{ height: '22px' }} translate="no" />
                </span>
              </div>
            </motion.article>

            {/* Bande panoramique TV & Bouquets */}
            <motion.article
              className="stream-panel stream-panel-tv"
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.12, ease: MOTION_EASE }}
            >
              <div>
                <span className="badge badge-gold mb-2">Télévision &amp; bouquets</span>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Réabonnements TV à Brazzaville</h3>
                <p className="text-muted" style={{ fontSize: '0.92rem', maxWidth: '50ch' }}>
                  Indiquez votre numéro de décodeur lors de la commande pour une vérification rapide du bouquet.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="stream-logo-pill">
                  <img src="/assets/brands/canal-plus.svg" alt="CANAL+" width={98} height={25} style={{ height: '22px' }} translate="no" />
                </span>
                <span className="stream-logo-pill" title="StarTimes — typographie temporaire (logo SVG officiel non disponible)">
                  <span className="brand-wordmark-fallback" translate="no">StarTimes</span>
                </span>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      <BrandShowcase
        title="Vos plateformes de divertissement préférées"
        subtitle="Découvrez les services disponibles dans notre catalogue."
      />

      {/* Offres filtrables issues de l'Admin */}
      <section className="section">
        <div className="container">
          <div className="compliance-box mb-4">
            <ShieldCheck size={20} color="#9A7629" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <div>
              <strong>Disponibilité réelle&nbsp;:</strong> aucune offre non autorisée n’est activée automatiquement.
              Le statut de chaque plateforme est géré directement depuis l’espace Administrateur.
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <strong className="tabular">{filtered.length} offre{filtered.length > 1 ? 's' : ''}</strong>
            <div className="tabs" role="tablist" aria-label="Filtrer par disponibilité">
              {[
                { id: 'all', label: `Toutes (${allStreaming.length})` },
                { id: 'sur_confirmation', label: 'Sur confirmation' },
                { id: 'disponible', label: 'Actives' },
                { id: 'bientot', label: 'Bientôt' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === t.id}
                  className={`tab-btn ${filter === t.id ? 'active' : ''}`}
                  onClick={() => setFilter(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            <div className="grid grid-3">
              {filtered.map((svc) => (
                <motion.div
                  key={svc.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: MOTION_EASE }}
                >
                  <ServiceCard service={svc} onAddToCart={onAddToCart} />
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
