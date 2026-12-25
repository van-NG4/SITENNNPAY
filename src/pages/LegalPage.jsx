import React from 'react';
import { FileText, ShieldCheck } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/seedData';

export default function LegalPage({ docKey, settings, onNavigate }) {
  const doc = LEGAL_DOCUMENTS[docKey] || LEGAL_DOCUMENTS.confidentialite;

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{doc.title}</h1>
          <p>Dernière mise à jour : {doc.updatedAt} • {settings.companyName}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tabs mb-4">
            <button type="button" className={`tab-btn ${docKey === 'confidentialite' ? 'active' : ''}`} onClick={() => onNavigate('legal-confidentialite')}>
              Confidentialité
            </button>
            <button type="button" className={`tab-btn ${docKey === 'cgv' ? 'active' : ''}`} onClick={() => onNavigate('legal-cgv')}>
              CGV
            </button>
            <button type="button" className={`tab-btn ${docKey === 'remboursement' ? 'active' : ''}`} onClick={() => onNavigate('legal-remboursement')}>
              Remboursement
            </button>
            <button type="button" className={`tab-btn ${docKey === 'donnees' ? 'active' : ''}`} onClick={() => onNavigate('legal-donnees')}>
              Données personnelles
            </button>
          </div>

          <article className="card" style={{ padding: '2.25rem', maxWidth: '880px' }}>
            <div className="flex items-center gap-2 mb-3">
              <FileText size={20} color="#A68218" />
              <h2 style={{ fontSize: '1.35rem' }}>{doc.title}</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              {doc.sections.map((sec, idx) => (
                <section key={idx}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem', color: 'var(--navy-800)' }}>
                    {sec.heading}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="compliance-box mt-4" style={{ fontSize: '0.84rem' }}>
              <ShieldCheck size={18} color="#A68218" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                Note : ces modèles doivent être relus et validés par un conseil juridique local à Brazzaville avant
                le lancement commercial officiel et la signature des contrats avec les prestataires agréés.
              </span>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
