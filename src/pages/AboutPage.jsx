import React from 'react';
import { Award, Compass, Eye, Globe2, HeartHandshake, ShieldCheck, Target, Zap } from 'lucide-react';

export default function AboutPage({ settings, onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>À propos de NNN PAY</h1>
          <p>
            Née à Brazzaville avec une ambition internationale, NNN PAY rend les services numériques, le divertissement
            légal et les paiements via partenaires agréés simples, fiables et accessibles.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2 mb-4" style={{ alignItems: 'stretch' }}>
            <div className="card">
              <div className="icon-box mb-3"><Eye size={24} /></div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>Notre vision</h2>
              <p className="text-muted" style={{ fontSize: '0.96rem' }}>
                Devenir une référence numérique de confiance au Congo-Brazzaville puis à l’international, en bâtissant
                un écosystème digital connecté, conforme aux réglementations et tourné vers l’avenir.
              </p>
            </div>
            <div className="card">
              <div className="icon-box mb-3"><Target size={24} /></div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '0.6rem' }}>Notre mission</h2>
              <p className="text-muted" style={{ fontSize: '0.96rem' }}>
                Simplifier le quotidien des particuliers et des entreprises en facilitant l’accès aux solutions de
                paiement agréées, aux offres de divertissement autorisées et à un accompagnement informatique humain et réactif.
              </p>
            </div>
          </div>

          {/* Valeurs */}
          <div className="section-header mt-4" style={{ paddingTop: '1.5rem' }}>
            <h2 className="section-title">Ce qui guide chacune de nos actions</h2>
          </div>

          <div className="grid grid-4 mb-4">
            <div className="card card-hover">
              <div className="icon-box icon-box-gold mb-2"><ShieldCheck size={20} /></div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>Sécurité &amp; conformité</h3>
              <p className="text-muted" style={{ fontSize: '0.86rem' }}>
                Respect strict des cadres légaux et zéro stockage de données bancaires sensibles.
              </p>
            </div>
            <div className="card card-hover">
              <div className="icon-box icon-box-gold mb-2"><Zap size={20} /></div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>Rapidité</h3>
              <p className="text-muted" style={{ fontSize: '0.86rem' }}>
                Des parcours simples, clairs et une réactivité directe sur WhatsApp Business.
              </p>
            </div>
            <div className="card card-hover">
              <div className="icon-box icon-box-gold mb-2"><HeartHandshake size={20} /></div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>Transparence</h3>
              <p className="text-muted" style={{ fontSize: '0.86rem' }}>
                Prix affichés en FCFA, conditions explicites et frais annoncés avant validation.
              </p>
            </div>
            <div className="card card-hover">
              <div className="icon-box icon-box-gold mb-2"><Globe2 size={20} /></div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>Ambition</h3>
              <p className="text-muted" style={{ fontSize: '0.86rem' }}>
                Une croissance progressive, maîtrisée et ouverte vers l’international.
              </p>
            </div>
          </div>

          {/* Engagement & Fiche projet */}
          <div className="grid grid-2 mt-4" style={{ paddingTop: '1rem' }}>
            <div className="card-navy" style={{ padding: '2rem' }}>
              <div className="flex items-center gap-2 mb-3">
                <Award size={22} color="#E9C95D" />
                <h3 style={{ fontSize: '1.28rem' }}>Notre engagement client</h3>
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', color: 'rgba(255,255,255,0.82)', fontSize: '0.94rem' }}>
                <li>Vérifier la disponibilité et les droits de chaque offre avant encaissement.</li>
                <li>Communiquer un récapitulatif clair et un identifiant unique pour chaque commande.</li>
                <li>Accompagner personnellement chaque client en français via WhatsApp ou téléphone.</li>
                <li>Faire évoluer la plateforme par étapes responsables, au rythme des accords partenaires.</li>
              </ul>
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <div className="flex items-center gap-2 mb-3">
                <Compass size={22} color="#A68218" />
                <h3 style={{ fontSize: '1.28rem' }}>Fiche d’identité</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.92rem' }}>
                <div className="flex justify-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Dénomination</span>
                  <strong>{settings.companyName}</strong>
                </div>
                <div className="flex justify-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Localisation</span>
                  <strong>{settings.location}</strong>
                </div>
                <div className="flex justify-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Statut</span>
                  <strong>{settings.legalStatus}</strong>
                </div>
                <div className="flex justify-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                  <span className="text-muted">Capital initial prévu</span>
                  <strong>{settings.capital}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Téléphone pro</span>
                  <strong>{settings.phone}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Feuille de route */}
          <div className="mt-4" style={{ paddingTop: '2rem' }}>
            <div className="section-header">
              <h2 className="section-title">Notre feuille de route en 3 phases</h2>
            </div>

            <div className="grid grid-3">
              <div className="card" style={{ borderTop: '4px solid #D4AF37' }}>
                <span className="badge badge-gold mb-2">Phase 1 — Active (MVP)</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>Version de lancement</h3>
                <ul className="service-features" style={{ marginBottom: 0 }}>
                  <li>Site vitrine &amp; identité premium</li>
                  <li>Catalogue &amp; tarifs modifiables</li>
                  <li>Commandes par formulaire &amp; panier</li>
                  <li>WhatsApp Business &amp; Admin simple</li>
                </ul>
              </div>
              <div className="card" style={{ borderTop: '4px solid #162D5A' }}>
                <span className="badge badge-info mb-2">Phase 2 — À venir</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>Version commerciale</h3>
                <ul className="service-features" style={{ marginBottom: 0 }}>
                  <li>Comptes clients dédiés</li>
                  <li>Paiements en ligne via partenaires agréés</li>
                  <li>Suivi avancé &amp; historique cloud</li>
                  <li>Facturation automatisée</li>
                </ul>
              </div>
              <div className="card" style={{ borderTop: '4px solid #0A1628' }}>
                <span className="badge badge-neutral mb-2">Phase 3 — Horizon</span>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem' }}>Version avancée</h3>
                <ul className="service-features" style={{ marginBottom: 0 }}>
                  <li>Connexion API fournisseurs autorisés</li>
                  <li>Activations automatisées</li>
                  <li>Programme de fidélité</li>
                  <li>Expansion internationale</li>
                </ul>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <button type="button" className="btn btn-gold btn-lg" onClick={() => onNavigate('contact')}>
                Entrer en contact avec l’équipe
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
