import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, LayoutGrid, List, Search, ShoppingBag, Tag } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { MOTION_EASE, Reveal } from '../components/MotionPrimitives';
import { AVAILABILITY_META, CATEGORY_LABELS, formatFCFA } from '../lib/format';

const LOGO_MAP = {
  'pay-mtn': { src: '/assets/brands/mtn.svg', alt: 'MTN', height: 22 },
  'pay-airtel': { src: '/assets/brands/airtel.svg', alt: 'Airtel', height: 22 },
  'pay-card': { src: '/assets/brands/visa.svg', alt: 'Visa', height: 14 },
  'str-netflix': { src: '/assets/brands/netflix.svg', alt: 'Netflix', height: 18 },
  'str-prime': { src: '/assets/brands/prime-video.svg', alt: 'Prime Video', height: 24 },
  'str-disney': { src: '/assets/brands/disney-plus.svg', alt: 'Disney+', height: 28 },
  'str-spotify': { src: '/assets/brands/spotify.svg', alt: 'Spotify', height: 22 },
  'str-youtube': { src: '/assets/brands/youtube-premium.svg', alt: 'YouTube Premium', height: 18 },
  'str-canal': { src: '/assets/brands/canal-plus.svg', alt: 'CANAL+', height: 18 },
};

export default function PricingPage({ services, promos, onAddToCart }) {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default'); // default | price_asc | price_desc
  const [viewMode, setViewMode] = useState('editorial'); // editorial | cards
  const [justAddedId, setJustAddedId] = useState(null);

  const activePromos = promos.filter((p) => p.active);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = services.filter((s) => {
      const catMatch = category === 'all' || s.category === category;
      const textMatch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.provider || '').toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortBy === 'price_asc') {
      return [...list].sort((a, b) => Number(a.price) - Number(b.price));
    }
    if (sortBy === 'price_desc') {
      return [...list].sort((a, b) => Number(b.price) - Number(a.price));
    }
    return list;
  }, [services, category, query, sortBy]);

  const groupedByCategory = useMemo(() => {
    const groups = new Map();
    for (const s of filtered) {
      if (!groups.has(s.category)) groups.set(s.category, []);
      groups.get(s.category).push(s);
    }
    return Array.from(groups.entries());
  }, [filtered]);

  const handleOrder = (svc) => {
    onAddToCart(svc);
    setJustAddedId(svc.id);
    window.setTimeout(() => setJustAddedId(null), 1400);
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <Reveal>
            <h1>Catalogue &amp; tarifs</h1>
            <p>
              Tous nos tarifs administrables sont exprimés en FCFA. Filtrez par univers, recherchez une offre et
              triez par prix en toute transparence.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {activePromos.length > 0 && (
            <Reveal className="compliance-box mb-4" style={{ alignItems: 'center' }}>
              <Tag size={19} color="#9A7629" style={{ flexShrink: 0 }} aria-hidden="true" />
              <div className="flex flex-wrap items-center gap-2">
                <strong>Codes promotionnels actifs&nbsp;:</strong>
                {activePromos.map((p) => (
                  <span key={p.id} className="badge badge-navy">
                    {p.code} (-{p.discountPercent}&nbsp;%)
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          {/* Barre de contrôle moderne */}
          <div className="card mb-4" style={{ padding: '1rem 1.25rem' }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="tabs" role="tablist" aria-label="Filtrer par catégorie">
                {[
                  { id: 'all', label: `Toutes (${services.length})` },
                  { id: 'paiement', label: 'Paiements' },
                  { id: 'streaming', label: 'Streaming' },
                  { id: 'numerique', label: 'Numérique' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={category === tab.id}
                    className={`tab-btn ${category === tab.id ? 'active' : ''}`}
                    onClick={() => setCategory(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div style={{ position: 'relative' }}>
                  <Search
                    size={16}
                    color="#66758C"
                    style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }}
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    className="form-input"
                    placeholder="Rechercher une offre…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    style={{ paddingLeft: '2.3rem', width: '210px' }}
                    aria-label="Rechercher une offre"
                  />
                </div>

                <select
                  className="form-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ width: 'auto', minWidth: '165px' }}
                  aria-label="Trier les offres"
                >
                  <option value="default">Tri&nbsp;: par défaut</option>
                  <option value="price_asc">Prix croissant</option>
                  <option value="price_desc">Prix décroissant</option>
                </select>

                <div className="flex gap-1">
                  <button
                    type="button"
                    className={`btn btn-sm ${viewMode === 'editorial' ? 'btn-navy' : 'btn-outline'}`}
                    onClick={() => setViewMode('editorial')}
                    aria-label="Vue liste éditoriale"
                    title="Vue éditoriale"
                  >
                    <List size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${viewMode === 'cards' ? 'btn-navy' : 'btn-outline'}`}
                    onClick={() => setViewMode('cards')}
                    aria-label="Vue grille"
                    title="Vue grille"
                  >
                    <LayoutGrid size={16} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>Aucune offre trouvée</h2>
              <p className="text-muted">Modifiez votre recherche ou changez de catégorie.</p>
            </div>
          ) : viewMode === 'editorial' ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${category}-${sortBy}-${query}`}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
              >
                {groupedByCategory.map(([catKey, items]) => (
                  <div key={catKey} className="pricing-group">
                    <div className="pricing-group-header">
                      <h2 style={{ fontSize: '1.35rem' }}>{CATEGORY_LABELS[catKey] || catKey}</h2>
                      <span className="text-muted tabular" style={{ fontSize: '0.84rem' }}>
                        {items.length} offre{items.length > 1 ? 's' : ''}
                      </span>
                    </div>

                    {items.map((svc) => {
                      const meta = AVAILABILITY_META[svc.availability] || AVAILABILITY_META.sur_confirmation;
                      const logo = LOGO_MAP[svc.id];
                      const added = justAddedId === svc.id;
                      return (
                        <article key={svc.id} className="pricing-row">
                          <div style={{ minWidth: 0 }}>
                            <div className="flex flex-wrap items-center gap-2">
                              {logo && (
                                <img
                                  src={logo.src}
                                  alt={logo.alt}
                                  height={logo.height}
                                  style={{ height: `${logo.height}px`, width: 'auto', objectFit: 'contain' }}
                                  translate="no"
                                />
                              )}
                              <h3 style={{ fontSize: '1.06rem' }}>{svc.name}</h3>
                            </div>
                            <p className="text-muted" style={{ fontSize: '0.86rem', marginTop: '0.3rem', maxWidth: '58ch' }}>
                              {svc.description}
                            </p>
                          </div>

                          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                            <div style={{ fontWeight: 600 }}>{svc.duration}</div>
                            <span className={`badge ${meta.className}`} style={{ marginTop: '0.35rem' }}>
                              {meta.label}
                            </span>
                          </div>

                          <div className="pricing-row-price">
                            {svc.oldPrice && (
                              <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-muted)', textDecoration: 'line-through', fontWeight: 500 }}>
                                {formatFCFA(svc.oldPrice)}
                              </span>
                            )}
                            {formatFCFA(svc.price)}
                          </div>

                          <button
                            type="button"
                            className={`btn btn-sm ${added ? 'btn-whatsapp' : svc.featured ? 'btn-gold' : 'btn-navy'}`}
                            onClick={() => handleOrder(svc)}
                          >
                            {added ? <Check size={15} aria-hidden="true" /> : <ShoppingBag size={15} aria-hidden="true" />}
                            {added ? 'Ajouté' : 'Commander'}
                          </button>
                        </article>
                      );
                    })}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          ) : (
            <AnimatePresence mode="popLayout">
              <div className="grid grid-3">
                {filtered.map((svc) => (
                  <motion.div
                    key={svc.id}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.24, ease: MOTION_EASE }}
                  >
                    <ServiceCard service={svc} onAddToCart={handleOrder} />
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          )}
        </div>
      </section>
    </>
  );
}
