import React from 'react';
import { ArrowRight, Building2, Check, Headphones, Laptop, ShoppingBag, UserCheck } from 'lucide-react';
import { MotionIcon, Reveal } from '../components/MotionPrimitives';
import { AVAILABILITY_META, formatFCFA } from '../lib/format';

const SECONDARY_ICONS = {
  'num-account': UserCheck,
  'num-support': Headphones,
  'num-digital': Laptop,
};

export default function ServicesPage({ services, onAddToCart, onNavigate }) {
  const digitalServices = services.filter((s) => s.category === 'numerique');
  const anchorService =
    digitalServices.find((s) => s.id === 'num-pro') || digitalServices[digitalServices.length - 1];
  const secondaryServices = digitalServices.filter((s) => s.id !== anchorService?.id);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <Reveal>
            <h1>Des solutions digitales pour aller plus loin.</h1>
            <p>Un accompagnement numérique adapté aux particuliers et aux professionnels.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-editorial-split">
            {/* Service principal mis en avant */}
            {anchorService && (
              <Reveal className="service-anchor-panel">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <MotionIcon
                      className="icon-box"
                      style={{ background: 'rgba(213,173,88,0.16)', border: '1px solid rgba(213,173,88,0.38)' }}
                    >
                      <Building2 size={22} color="#E6C67E" aria-hidden="true" />
                    </MotionIcon>
                    <span className="badge" style={{ background: 'rgba(32,184,137,0.18)', color: '#78E2C1' }}>
                      {(AVAILABILITY_META[anchorService.availability] || AVAILABILITY_META.disponible).label}
                    </span>
                  </div>

                  <h3>{anchorService.name}</h3>
                  <p style={{ color: 'rgba(247,248,250,0.78)', marginTop: '0.65rem', fontSize: '0.96rem' }}>
                    {anchorService.description}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0 0', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {(anchorService.features || []).map((f, idx) => (
                      <li key={idx} className="flex items-center gap-2" style={{ fontSize: '0.9rem', color: 'rgba(247,248,250,0.88)' }}>
                        <Check size={16} color="#20B889" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: '#F3DFAE', marginBottom: '0.2rem' }}>
                    {formatFCFA(anchorService.price)}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(247,248,250,0.62)', marginBottom: '1.25rem' }}>
                    {anchorService.duration}
                  </div>
                  <button
                    type="button"
                    className="btn btn-gold w-full"
                    onClick={() => onAddToCart(anchorService)}
                  >
                    <ShoppingBag size={16} aria-hidden="true" />
                    Commander ce forfait
                  </button>
                </div>
              </Reveal>
            )}

            {/* Services secondaires en lignes éditoriales épurées */}
            <Reveal delay={0.08} className="service-secondary-list">
              {secondaryServices.map((svc) => {
                const Icon = SECONDARY_ICONS[svc.id] || Laptop;
                return (
                  <article key={svc.id} className="service-secondary-row">
                    <MotionIcon className="icon-box icon-box-gold">
                      <Icon size={20} aria-hidden="true" />
                    </MotionIcon>

                    <div style={{ minWidth: 0 }}>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 style={{ fontSize: '1.08rem' }}>{svc.name}</h3>
                        <span className="tabular" style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--gold-600)' }}>
                          {formatFCFA(svc.price)}
                        </span>
                      </div>
                      <p className="text-muted" style={{ fontSize: '0.88rem', marginTop: '0.25rem' }}>
                        {svc.description}
                      </p>
                      <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        {svc.duration}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-navy btn-sm"
                      onClick={() => onAddToCart(svc)}
                    >
                      Commander
                    </button>
                  </article>
                );
              })}
            </Reveal>
          </div>

          {/* Bande devis sur mesure */}
          <Reveal delay={0.12} className="mt-4" style={{ paddingTop: '1.5rem' }}>
            <div className="card-navy flex flex-wrap items-center justify-between gap-3" style={{ display: 'flex', padding: '2rem 2.25rem' }}>
              <div>
                <h2 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '0.3rem' }}>
                  Un besoin spécifique pour votre activité&nbsp;?
                </h2>
                <p style={{ color: 'rgba(247,248,250,0.75)', fontSize: '0.94rem' }}>
                  Décrivez votre objectif : nous vous proposons une solution claire et chiffrée en FCFA.
                </p>
              </div>
              <button type="button" className="btn btn-gold" onClick={() => onNavigate('contact')}>
                Demander un devis
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
