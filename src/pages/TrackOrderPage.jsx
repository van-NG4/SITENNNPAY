import React, { useState } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import { buildWhatsAppUrl, formatDate, formatFCFA, ORDER_STATUS_META } from '../lib/format';

export default function TrackOrderPage({ orders, settings }) {
  const [refInput, setRefInput] = useState('');
  const [searched, setSearched] = useState(false);

  const match = refInput.trim()
    ? orders.find(
        (o) =>
          o.id.toLowerCase() === refInput.trim().toLowerCase() ||
          o.customerPhone.replace(/\D/g, '').endsWith(refInput.replace(/\D/g, '').slice(-6))
      )
    : null;

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>Suivre une commande</h1>
          <p>
            Saisissez votre référence de commande (ex. NNN-DEMO01 ou votre référence reçue) pour consulter son statut en temps réel.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          <form className="card mb-4" onSubmit={handleSearch}>
            <label className="form-label" htmlFor="track-input">Référence de commande</label>
            <div className="flex flex-wrap gap-2 mt-1">
              <input
                id="track-input"
                className="form-input"
                style={{ flex: 1, minWidth: '220px' }}
                placeholder="Ex. NNN-DEMO01"
                value={refInput}
                onChange={(e) => {
                  setRefInput(e.target.value);
                  setSearched(false);
                }}
              />
              <button type="submit" className="btn btn-gold">
                <Search size={17} /> Rechercher
              </button>
            </div>
            <p className="form-hint mt-2">
              Astuce de démonstration : testez avec <strong>NNN-DEMO01</strong>, <strong>NNN-DEMO02</strong> ou <strong>NNN-DEMO03</strong>.
            </p>
          </form>

          {searched && !match && (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <h3 style={{ marginBottom: '0.4rem' }}>Aucune commande trouvée</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                Vérifiez votre référence ou contactez notre service client sur WhatsApp Business.
              </p>
            </div>
          )}

          {match && (
            <div className="card">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <span className="text-muted" style={{ fontSize: '0.8rem' }}>Référence</span>
                  <h2 style={{ fontSize: '1.4rem' }}>{match.id}</h2>
                </div>
                <span className={`badge ${(ORDER_STATUS_META[match.status] || ORDER_STATUS_META.en_attente).className}`}>
                  {(ORDER_STATUS_META[match.status] || ORDER_STATUS_META.en_attente).label}
                </span>
              </div>

              <div className="grid grid-2 mb-3" style={{ fontSize: '0.9rem', background: 'var(--navy-50)', padding: '1rem', borderRadius: '12px' }}>
                <div><span className="text-muted">Client :</span> <strong>{match.customerName}</strong></div>
                <div><span className="text-muted">Date :</span> <strong>{formatDate(match.createdAt)}</strong></div>
                <div><span className="text-muted">Paiement :</span> <strong>{match.paymentMethod}</strong></div>
                <div>
                  <span className="text-muted">Paiement confirmé :</span>{' '}
                  <strong style={{ color: match.paymentConfirmed ? '#0D8A5A' : '#B57208' }}>
                    {match.paymentConfirmed ? 'Oui' : 'En attente'}
                  </strong>
                </div>
              </div>

              <h4 style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>Articles</h4>
              <ul style={{ margin: '0 0 1rem', paddingLeft: '1.2rem', fontSize: '0.9rem' }}>
                {match.items.map((i, idx) => (
                  <li key={idx}>
                    {i.name} ×{i.quantity} — <strong>{formatFCFA(i.price * i.quantity)}</strong>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3" style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                <div style={{ fontSize: '1.1rem' }}>
                  Total : <strong>{formatFCFA(match.total)}</strong>
                </div>
                <a
                  href={buildWhatsAppUrl(
                    settings.whatsapp,
                    `Bonjour NNN PAY, je souhaite un point d’avancement sur ma commande ${match.id}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={16} /> Contacter le support
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
