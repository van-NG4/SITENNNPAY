import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

/**
 * Logos authentiques téléchargés localement dans /public/assets/brands/
 * Hauteurs optiques harmonisées pour respecter les proportions d'origine sans recoloration.
 */
const BRANDS = [
  {
    id: 'netflix',
    name: 'Netflix',
    src: '/assets/brands/netflix.svg',
    width: 112,
    height: 30,
  },
  {
    id: 'prime-video',
    name: 'Prime Video',
    src: '/assets/brands/prime-video.svg',
    width: 120,
    height: 37,
  },
  {
    id: 'disney-plus',
    name: 'Disney+',
    src: '/assets/brands/disney-plus.svg',
    width: 96,
    height: 52,
  },
  {
    id: 'spotify',
    name: 'Spotify',
    src: '/assets/brands/spotify.svg',
    width: 116,
    height: 35,
  },
  {
    id: 'youtube-premium',
    name: 'YouTube Premium',
    src: '/assets/brands/youtube-premium.svg',
    width: 132,
    height: 27,
  },
  {
    id: 'canal-plus',
    name: 'CANAL+',
    src: '/assets/brands/canal-plus.svg',
    width: 116,
    height: 29,
  },
  {
    id: 'startimes',
    name: 'StarTimes',
    src: null, // Fichier SVG officiel introuvable : rendu typographique temporaire honnête
  },
];

function BrandTile({ brand, duplicate = false }) {
  return (
    <div
      className="brand-tile"
      aria-hidden={duplicate ? 'true' : undefined}
      title={brand.name}
    >
      {brand.src ? (
        <img
          src={brand.src}
          alt={duplicate ? '' : brand.name}
          width={brand.width}
          height={brand.height}
          loading="lazy"
          style={{ height: `${brand.height}px` }}
          translate="no"
        />
      ) : (
        <span className="brand-wordmark-fallback" translate="no">
          {brand.name}
        </span>
      )}
    </div>
  );
}

export default function BrandShowcase({
  title = 'Vos plateformes de divertissement préférées',
  subtitle = 'Découvrez les services disponibles dans notre catalogue.',
}) {
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <section className="brand-showcase" aria-labelledby="brand-showcase-title">
      <div className="container">
        <motion.div
          className="brand-showcase-head"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2 id="brand-showcase-title">{title}</h2>
            <p>{subtitle}</p>
          </div>

          {!prefersReduced && (
            <button
              type="button"
              className="marquee-control"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Reprendre le défilement des marques' : 'Mettre en pause le défilement des marques'}
            >
              {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
              <span>{paused ? 'Lecture' : 'Pause'}</span>
            </button>
          )}
        </motion.div>

        {prefersReduced ? (
          <div className="brand-static-grid">
            {BRANDS.map((brand) => (
              <BrandTile key={brand.id} brand={brand} />
            ))}
          </div>
        ) : (
          <div className="brand-marquee-viewport">
            <div className={`brand-marquee-track ${paused ? 'paused' : ''}`}>
              {BRANDS.map((brand) => (
                <BrandTile key={`a-${brand.id}`} brand={brand} />
              ))}
              {BRANDS.map((brand) => (
                <BrandTile key={`b-${brand.id}`} brand={brand} duplicate />
              ))}
            </div>
          </div>
        )}

        <p className="brand-disclaimer">
          Les marques affichées demeurent la propriété exclusive de leurs titulaires respectifs. Aucun partenariat officiel
          n’est revendiqué sans accord confirmé ; la disponibilité de chaque offre est vérifiée avant activation.
        </p>
      </div>
    </section>
  );
}
