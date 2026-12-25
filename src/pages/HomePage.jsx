import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Globe2,
  Laptop,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Tv,
} from 'lucide-react';
import HeroCard3D from '../components/HeroCard3D';
import BrandShowcase from '../components/BrandShowcase';
import PaymentFlowVisual from '../components/PaymentFlowVisual';
import ServiceCard from '../components/ServiceCard';
import { MOTION_EASE, Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { buildWhatsAppUrl } from '../lib/format';

export default function HomePage({ services, promos, settings, onNavigate, onAddToCart }) {
  const prefersReduced = useReducedMotion();
  const [copiedCode, setCopiedCode] = useState(null);

  const activePromos = promos.filter((p) => p.active);
  const featuredServices = services.filter((s) => s.featured).slice(0, 3);

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Bonjour ${settings.shortName}, je souhaite passer une commande ou obtenir des informations.`
  );

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard restriction
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2200);
  };

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero-v2">
        <img
          src="/hero-network.jpg"
          alt=""
          aria-hidden="true"
          className="hero-v2-bg-photo"
          fetchPriority="high"
        />
        <div className="hero-grid-lines" aria-hidden="true" />

        <div className="container hero-v2-inner">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: MOTION_EASE }}
          >
            <div className="hero-location-pill">
              <span className="live-dot" aria-hidden="true" />
              <span>Brazzaville, République du Congo</span>
            </div>

            <h1 className="hero-v2-title">
              Votre univers digital, sans frontières.
            </h1>

            <p className="hero-v2-subtitle">
              Paiements, divertissement et solutions numériques&nbsp;: accédez à vos
              services essentiels depuis une seule plateforme.
            </p>

            <div className="hero-v2-ctas">
              <button type="button" className="btn btn-gold btn-lg" onClick={() => onNavigate('services')}>
                Découvrir nos services
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-outline-light btn-lg" onClick={() => onNavigate('tarifs')}>
                Commander maintenant
              </button>
            </div>

            <div className="hero-payments-row">
              <span>Solutions envisagées via prestataires agréés&nbsp;:</span>
              <strong>MTN Mobile Money</strong>
              <strong>Airtel Money</strong>
              <strong>Visa</strong>
              <strong>Mastercard</strong>
            </div>
          </motion.div>

          <HeroCard3D />
        </div>
      </section>

      {/* 2. BANDE DE LOGOS AUTHENTIQUES */}
      <BrandShowcase
        title="Vos plateformes de divertissement préférées"
        subtitle="Découvrez les services disponibles dans notre catalogue."
      />

      {/* 3. PAIEMENTS & TRANSFERTS — Aperçu asymétrique avec illustration flux */}
      <section className="section">
        <div className="container">
          <div className="payment-hero-split">
            <Reveal>
              <h2 className="section-title" style={{ maxWidth: '16ch' }}>
                Vos paiements, en toute simplicité.
              </h2>
              <p className="section-subtitle">
                Découvrez des solutions de paiement adaptées à vos besoins, avec des prestataires autorisés et des parcours simples.
              </p>

              <ul className="payment-benefit-list">
                <li>
                  <Check size={17} color="#158F6A" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>Estimation transparente des frais en FCFA.</span>
                </li>
                <li>
                  <Check size={17} color="#158F6A" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>Prestataires partenaires agréés uniquement.</span>
                </li>
                <li>
                  <Check size={17} color="#158F6A" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>Aucune donnée bancaire stockée sur le site.</span>
                </li>
              </ul>

              <button type="button" className="btn btn-navy" onClick={() => onNavigate('paiements')}>
                Découvrir les solutions
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              <div className="payment-logos-bar">
                <div className="payment-logo-tile">
                  <img src="/assets/brands/mtn.svg" alt="MTN Mobile Money" width={26} height={26} style={{ height: '24px' }} translate="no" />
                </div>
                <div className="payment-logo-tile">
                  <img src="/assets/brands/airtel.svg" alt="Airtel Money" width={22} height={22} style={{ height: '22px' }} translate="no" />
                </div>
                <div className="payment-logo-tile">
                  <img src="/assets/brands/visa.svg" alt="Visa" width={50} height={16} style={{ height: '14px' }} translate="no" />
                </div>
                <div className="payment-logo-tile">
                  <img src="/assets/brands/mastercard.svg" alt="Mastercard" width={30} height={24} style={{ height: '22px' }} translate="no" />
                </div>
              </div>
            </Reveal>

            <PaymentFlowVisual />
          </div>
        </div>
      </section>

      {/* 4. SERVICES NUMÉRIQUES & DIVERTISSEMENT — Duo éditorial sobre */}
      <section className="section section-white" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: '1.75rem' }}>
            <Reveal className="stream-panel stream-panel-cinema">
              <div>
                <div className="icon-box" style={{ background: 'rgba(213,173,88,0.16)', border: '1px solid rgba(213,173,88,0.34)', marginBottom: '1.15rem' }}>
                  <Tv size={22} color="#E6C67E" aria-hidden="true" />
                </div>
                <h3>Le divertissement que vous aimez, à portée de main.</h3>
                <p>
                  Retrouvez vos univers de films, séries, musique et télévision dans un catalogue pensé pour vous.
                </p>
              </div>
              <div>
                <button type="button" className="btn btn-gold" onClick={() => onNavigate('streaming')}>
                  Explorer le streaming
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="bento-card" style={{ minHeight: '290px' }}>
              <div>
                <div className="icon-box icon-box-emerald mb-3">
                  <Laptop size={22} aria-hidden="true" />
                </div>
                <h3 style={{ fontSize: 'clamp(1.45rem, 2.2vw, 1.8rem)', marginBottom: '0.5rem' }}>
                  Des solutions digitales pour aller plus loin.
                </h3>
                <p className="text-muted" style={{ fontSize: '0.96rem', maxWidth: '42ch' }}>
                  Un accompagnement numérique adapté aux particuliers et aux professionnels&nbsp;: comptes,
                  assistance IT et outils pro.
                </p>
              </div>
              <div>
                <button type="button" className="btn btn-outline" onClick={() => onNavigate('services')}>
                  Voir les services numériques
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. SÉLECTION DU CATALOGUE */}
      <section className="section">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="section-title" style={{ marginBottom: '0.35rem' }}>Services les plus demandés</h2>
              <p className="section-subtitle">
                Tarifs transparents en francs CFA, administrables à tout moment.
              </p>
            </div>
            <button type="button" className="btn btn-navy" onClick={() => onNavigate('tarifs')}>
              Tout le catalogue
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <StaggerGroup className="grid grid-3">
            {featuredServices.map((svc) => (
              <StaggerItem key={svc.id}>
                <ServiceCard service={svc} onAddToCart={onAddToCart} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. PROMOTIONS */}
      {activePromos.length > 0 && (
        <section className="section section-navy">
          <div className="container">
            <div className="grid grid-2" style={{ alignItems: 'center', gap: '3rem' }}>
              <Reveal>
                <h2 className="section-title">Avantages de lancement</h2>
                <p className="section-subtitle mb-3">
                  Copiez un code actif pour l’appliquer directement dans votre panier avant confirmation.
                </p>
                <button type="button" className="btn btn-outline-light" onClick={() => onNavigate('tarifs')}>
                  Accéder aux tarifs
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </Reveal>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {activePromos.map((promo) => {
                  const isCopied = copiedCode === promo.code;
                  return (
                    <div key={promo.id} className="promo-voucher">
                      <div className="flex items-center justify-between gap-2">
                        <span className="badge" style={{ background: 'rgba(32,184,137,0.18)', color: '#78E2C1' }}>
                          -{promo.discountPercent}&nbsp;%
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'rgba(247,248,250,0.62)' }}>
                          Valable jusqu’au {promo.validUntil}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.16rem' }}>{promo.title}</h3>
                      <p style={{ fontSize: '0.9rem', color: 'rgba(247,248,250,0.74)' }}>
                        {promo.description}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                        <button
                          type="button"
                          className="voucher-code-btn"
                          onClick={() => handleCopyCode(promo.code)}
                          aria-label={`Copier le code ${promo.code}`}
                        >
                          <span>{promo.code}</span>
                          {isCopied ? <Check size={15} color="#20B889" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                        </button>
                        {isCopied && (
                          <span style={{ fontSize: '0.82rem', color: '#78E2C1', fontWeight: 600 }}>Code copié</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. CONFIANCE & ACCOMPAGNEMENT */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'start', gap: '3.5rem' }}>
            <Reveal>
              <h2 className="section-title mb-3">Une approche exigeante et transparente</h2>
              <div className="trust-list">
                <div className="trust-item">
                  <div className="icon-box icon-box-emerald"><Lock size={20} aria-hidden="true" /></div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>Zéro donnée bancaire stockée</h3>
                    <p className="text-muted" style={{ fontSize: '0.92rem' }}>
                      Aucun numéro de carte ni code PIN Mobile Money n’est collecté sur le site.
                    </p>
                  </div>
                </div>
                <div className="trust-item">
                  <div className="icon-box icon-box-gold"><ShieldCheck size={20} aria-hidden="true" /></div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>Disponibilité vérifiée</h3>
                    <p className="text-muted" style={{ fontSize: '0.92rem' }}>
                      Chaque abonnement et montant en FCFA est confirmé avant toute redirection partenaire.
                    </p>
                  </div>
                </div>
                <div className="trust-item">
                  <div className="icon-box"><Globe2 size={20} aria-hidden="true" /></div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.2rem' }}>Pensé pour grandir</h3>
                    <p className="text-muted" style={{ fontSize: '0.92rem' }}>
                      Architecture prête pour les comptes clients, API partenaires et déploiement international.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="card-navy" style={{ padding: '2.25rem' }}>
              <span className="badge" style={{ background: 'rgba(32,184,137,0.18)', color: '#78E2C1', marginBottom: '1rem' }}>
                Service client à Brazzaville
              </span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>
                Nous sommes là pour vous accompagner.
              </h3>
              <p style={{ color: 'rgba(247,248,250,0.75)', fontSize: '0.94rem', marginBottom: '1.6rem' }}>
                Contactez notre équipe commerciale sur WhatsApp Business, par téléphone ou via le formulaire dédié.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem', fontSize: '0.92rem', color: 'rgba(247,248,250,0.88)' }}>
                <div className="flex items-center gap-2">
                  <Phone size={16} color="#E6C67E" aria-hidden="true" />
                  <a href={`tel:+242${settings.phone.replace(/\D/g, '').replace(/^0/, '')}`} className="tabular">
                    {settings.phone}
                  </a>
                </div>
                <div style={{ color: 'rgba(247,248,250,0.68)', fontSize: '0.86rem' }}>E-mail&nbsp;: {settings.email}</div>
                <div style={{ color: 'rgba(247,248,250,0.68)', fontSize: '0.86rem' }}>{settings.hours}</div>
              </div>

              <div className="flex flex-wrap gap-2">
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ flex: 1 }}>
                  <MessageCircle size={17} aria-hidden="true" />
                  WhatsApp
                </a>
                <button type="button" className="btn btn-outline-light" style={{ flex: 1 }} onClick={() => onNavigate('contact')}>
                  Nous écrire
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
