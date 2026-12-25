import React from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { AVAILABILITY_META, formatFCFA } from '../lib/format';

/** Correspondance avec les vrais logos SVG locaux téléchargés dans /public/assets/brands/ */
const BRAND_LOGO_MAP = {
  'str-netflix': { src: '/assets/brands/netflix.svg', alt: 'Netflix', height: 22, width: 82 },
  'str-prime': { src: '/assets/brands/prime-video.svg', alt: 'Prime Video', height: 28, width: 92 },
  'str-disney': { src: '/assets/brands/disney-plus.svg', alt: 'Disney+', height: 34, width: 64 },
  'str-spotify': { src: '/assets/brands/spotify.svg', alt: 'Spotify', height: 26, width: 86 },
  'str-youtube': { src: '/assets/brands/youtube-premium.svg', alt: 'YouTube Premium', height: 22, width: 108 },
  'str-canal': { src: '/assets/brands/canal-plus.svg', alt: 'CANAL+', height: 22, width: 88 },
};

export default function ServiceCard({ service, onAddToCart }) {
  const statusMeta = AVAILABILITY_META[service.availability] || AVAILABILITY_META.sur_confirmation;
  const isSoon = service.availability === 'bientot';
  const brandLogo = BRAND_LOGO_MAP[service.id];

  return (
    <article className={`service-card ${service.featured ? 'featured' : ''}`}>
      <div className="flex items-center justify-between gap-2 mb-3">
        {brandLogo ? (
          <div style={{ height: '36px', display: 'flex', alignItems: 'center' }}>
            <img
              src={brandLogo.src}
              alt={brandLogo.alt}
              width={brandLogo.width}
              height={brandLogo.height}
              loading="lazy"
              style={{ height: `${brandLogo.height}px`, width: 'auto', objectFit: 'contain' }}
              translate="no"
            />
          </div>
        ) : (
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            {service.provider}
          </span>
        )}
        <span className={`badge ${statusMeta.className}`}>{statusMeta.label}</span>
      </div>

      <h3 style={{ fontSize: '1.15rem' }}>{service.name}</h3>
      <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
        {service.description}
      </p>

      <div className="service-price tabular">
        {service.oldPrice && (
          <span className="service-price-old">{formatFCFA(service.oldPrice)}</span>
        )}
        <span>{formatFCFA(service.price)}</span>
      </div>
      <div className="service-meta">{service.duration}</div>

      <ul className="service-features">
        {(service.features || []).map((feat, idx) => (
          <li key={idx}>
            <Check size={16} color="#158F6A" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
            <span>{feat}</span>
          </li>
        ))}
      </ul>

      {service.conditions && (
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '1.1rem' }}>
          {service.conditions}
        </p>
      )}

      <button
        type="button"
        className={`btn w-full ${service.featured ? 'btn-gold' : isSoon ? 'btn-outline' : 'btn-navy'}`}
        onClick={() => onAddToCart(service)}
      >
        <ShoppingBag size={16} aria-hidden="true" />
        {isSoon ? 'Pré-demande d’information' : 'Commander'}
      </button>
    </article>
  );
}
