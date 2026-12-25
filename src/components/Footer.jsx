import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Shield } from 'lucide-react';
import Logo from './Logo';
import { buildWhatsAppUrl } from '../lib/format';

export default function Footer({ settings, onNavigate }) {
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Bonjour ${settings.shortName}, je vous contacte depuis votre site web.`
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Logo variant="light" size={42} />
            <p style={{ marginTop: '1rem', color: '#E9C95D', fontWeight: 600, fontSize: '0.92rem' }}>
              {settings.slogan}
            </p>
            <p style={{ marginTop: '0.65rem', fontSize: '0.88rem', lineHeight: 1.6 }}>
              Plateforme commerciale et services numériques basée à {settings.location}.
              Solutions accessibles via des prestataires partenaires agréés.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {Object.entries(settings.socials || {}).map(([name, url]) => (
                <a
                  key={name}
                  href={url || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    textTransform: 'capitalize',
                    padding: '0.35rem 0.7rem',
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.14)',
                    color: '#FFFFFF',
                  }}
                >
                  {name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => onNavigate('accueil')}>Accueil</button></li>
              <li><button type="button" onClick={() => onNavigate('paiements')}>Paiements &amp; transferts</button></li>
              <li><button type="button" onClick={() => onNavigate('streaming')}>Streaming &amp; divertissement</button></li>
              <li><button type="button" onClick={() => onNavigate('services')}>Services numériques</button></li>
              <li><button type="button" onClick={() => onNavigate('tarifs')}>Nos tarifs (FCFA)</button></li>
              <li><button type="button" onClick={() => onNavigate('suivi')}>Suivre une commande</button></li>
            </ul>
          </div>

          <div>
            <h4>Entreprise &amp; Légal</h4>
            <ul className="footer-links">
              <li><button type="button" onClick={() => onNavigate('a-propos')}>À propos de NNN PAY</button></li>
              <li><button type="button" onClick={() => onNavigate('legal-confidentialite')}>Politique de confidentialité</button></li>
              <li><button type="button" onClick={() => onNavigate('legal-cgv')}>Conditions Générales de Vente</button></li>
              <li><button type="button" onClick={() => onNavigate('legal-remboursement')}>Politique de remboursement</button></li>
              <li><button type="button" onClick={() => onNavigate('legal-donnees')}>Données personnelles</button></li>
              <li>
                <button type="button" onClick={() => onNavigate('admin')} style={{ color: '#E9C95D' }}>
                  Espace Administrateur
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4>Contact &amp; Assistance</h4>
            <ul className="footer-links" style={{ gap: '0.75rem' }}>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center', fontSize: '0.88rem' }}>
                <MapPin size={16} color="#D4AF37" />
                <span>{settings.location}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center', fontSize: '0.88rem' }}>
                <Phone size={16} color="#D4AF37" />
                <a href={`tel:+242${settings.phone.replace(/\D/g, '').replace(/^0/, '')}`}>
                  {settings.phone}
                </a>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center', fontSize: '0.88rem' }}>
                <MessageCircle size={16} color="#4ADE80" />
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp Business
                </a>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'center', fontSize: '0.88rem' }}>
                <Mail size={16} color="#D4AF37" />
                <span>{settings.email}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.82rem' }}>
                <Clock size={15} color="#D4AF37" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{settings.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            padding: '0.9rem 1.1rem',
            borderRadius: '12px',
            background: 'rgba(212,175,55,0.08)',
            border: '1px solid rgba(212,175,55,0.22)',
            marginBottom: '1.5rem',
            display: 'flex',
            gap: '0.7rem',
            alignItems: 'flex-start',
            fontSize: '0.8rem',
            color: 'rgba(255,255,255,0.78)',
          }}
        >
          <Shield size={17} color="#D4AF37" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>
            <strong>Conformité &amp; sécurité :</strong> {settings.legalStatus}. Aucune donnée bancaire sensible n’est
            stockée sur ce site. Les activités de paiement réglementées (MTN Mobile Money, Airtel Money, Visa, Mastercard)
            sont réalisées exclusivement par des prestataires partenaires agréés. Les marques tierces citées demeurent
            la propriété de leurs titulaires respectifs.
          </span>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {settings.companyName}. Tous droits réservés.
          </span>
          <span>
            Brazzaville, République du Congo • Tarifs exprimés en FCFA
          </span>
        </div>
      </div>
    </footer>
  );
}
