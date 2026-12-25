import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { MotionIcon, Reveal } from '../components/MotionPrimitives';
import { buildWhatsAppUrl } from '../lib/format';

export default function ContactPage({ settings, onSubmitTicket }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Renseignement sur une offre',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    `Bonjour ${settings.shortName}, j’ai une question concernant vos services.`
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Veuillez indiquer votre nom complet.';
    if (!form.message.trim() || form.message.trim().length < 8) {
      nextErrors.message = 'Précisez votre demande (8 caractères minimum).';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Adresse e-mail invalide.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const ticket = onSubmitTicket({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      subject: form.subject,
      message: form.message.trim(),
    });
    setSubmittedTicket(ticket);
    setForm({ name: '', phone: '', email: '', subject: 'Renseignement sur une offre', message: '' });
  };

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <Reveal>
            <h1>Nous sommes là pour vous accompagner.</h1>
            <p>
              Une question sur un tarif, un paiement ou une prestation numérique&nbsp;? Échangez avec l’équipe
              NNN PAY à Brazzaville.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'start', gap: '2.5rem' }}>
            {/* Colonne gauche : Coordonnées & WhatsApp mis en valeur avec mesure */}
            <Reveal>
              <div className="whatsapp-highlight">
                <div className="flex items-center gap-3">
                  <MotionIcon
                    className="icon-box"
                    style={{ background: 'var(--whatsapp)', color: '#FFFFFF' }}
                  >
                    <MessageCircle size={22} aria-hidden="true" />
                  </MotionIcon>
                  <div>
                    <strong style={{ display: 'block', color: 'var(--navy-900)', fontSize: '1rem' }}>
                      Réponse rapide sur WhatsApp Business
                    </strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Canal privilégié pour vos commandes et suivis.
                    </span>
                  </div>
                </div>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm">
                  Discuter
                </a>
              </div>

              <div className="card" style={{ padding: '1.5rem 1.75rem' }}>
                <div className="contact-detail-row">
                  <MotionIcon className="icon-box icon-box-gold" style={{ width: 42, height: 42 }}>
                    <Phone size={18} aria-hidden="true" />
                  </MotionIcon>
                  <div>
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>Téléphone professionnel</div>
                    <a
                      href={`tel:+242${settings.phone.replace(/\D/g, '').replace(/^0/, '')}`}
                      className="tabular"
                      style={{ fontWeight: 700, fontSize: '1.08rem', color: 'var(--navy-900)' }}
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <MotionIcon className="icon-box icon-box-gold" style={{ width: 42, height: 42 }}>
                    <Mail size={18} aria-hidden="true" />
                  </MotionIcon>
                  <div>
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>Adresse e-mail</div>
                    <strong>{settings.email}</strong>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <MotionIcon className="icon-box icon-box-gold" style={{ width: 42, height: 42 }}>
                    <MapPin size={18} aria-hidden="true" />
                  </MotionIcon>
                  <div>
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>Localisation</div>
                    <strong>{settings.location}</strong>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <MotionIcon className="icon-box icon-box-gold" style={{ width: 42, height: 42 }}>
                    <Clock size={18} aria-hidden="true" />
                  </MotionIcon>
                  <div>
                    <div className="text-muted" style={{ fontSize: '0.8rem' }}>Horaires d’assistance</div>
                    <strong style={{ fontSize: '0.94rem' }}>{settings.hours}</strong>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Colonne droite : Formulaire de contact */}
            <Reveal delay={0.08} className="card" style={{ padding: '2rem 2.25rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Écrire à l’assistance</h2>
              <p className="text-muted mb-3" style={{ fontSize: '0.9rem' }}>
                Votre message est enregistré directement dans l’espace Administrateur.
              </p>

              {submittedTicket ? (
                <div style={{ textAlign: 'center', padding: '1.75rem 0' }} role="status" aria-live="polite">
                  <CheckCircle2 size={46} color="#158F6A" style={{ margin: '0 auto 0.85rem' }} aria-hidden="true" />
                  <h3 style={{ marginBottom: '0.4rem' }}>Demande envoyée</h3>
                  <p className="text-muted" style={{ fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                    Référence d’assistance&nbsp;: <strong>{submittedTicket.id}</strong>. Notre équipe vous répondra
                    pendant nos horaires d’ouverture.
                  </p>
                  <button type="button" className="btn btn-navy" onClick={() => setSubmittedTicket(null)}>
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-group">
                    <label className="form-label" htmlFor="ct-name">Nom complet *</label>
                    <input
                      id="ct-name"
                      name="name"
                      autoComplete="name"
                      className="form-input"
                      placeholder="Ex. Marie-Claire Mbemba…"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                    />
                    {errors.name && (
                      <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>{errors.name}</span>
                    )}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="ct-phone">Téléphone / WhatsApp</label>
                      <input
                        id="ct-phone"
                        name="tel"
                        type="tel"
                        autoComplete="tel"
                        className="form-input"
                        placeholder="06 XX XX XXX…"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="ct-email">Adresse e-mail</label>
                      <input
                        id="ct-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        spellCheck={false}
                        className="form-input"
                        placeholder="vous@exemple.com…"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                      />
                      {errors.email && (
                        <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="ct-subject">Objet</label>
                    <select
                      id="ct-subject"
                      className="form-select"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    >
                      <option value="Renseignement sur une offre">Renseignement sur une offre</option>
                      <option value="Paiement & transfert">Paiement &amp; transfert</option>
                      <option value="Disponibilité abonnement streaming">Disponibilité abonnement streaming</option>
                      <option value="Assistance informatique / devis pro">Assistance informatique / devis pro</option>
                      <option value="Partenariat / réclamation">Partenariat / réclamation</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="ct-msg">Votre message *</label>
                    <textarea
                      id="ct-msg"
                      className="form-textarea"
                      placeholder="Décrivez votre besoin en quelques lignes…"
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                    />
                    {errors.message && (
                      <span style={{ fontSize: '0.8rem', color: 'var(--danger)' }}>{errors.message}</span>
                    )}
                  </div>

                  <button type="submit" className="btn btn-gold w-full">
                    <Send size={16} aria-hidden="true" />
                    Envoyer la demande
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
