import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  CreditCard,
  Info,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import PaymentFlowVisual from '../components/PaymentFlowVisual';
import ServiceCard from '../components/ServiceCard';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { buildWhatsAppUrl, formatFCFA } from '../lib/format';

export default function PaymentsPage({
  services,
  paymentFees,
  settings,
  onAddToCart,
  onSubmitOrder,
}) {
  const simulatorRef = useRef(null);
  const paymentServices = services.filter((s) => s.category === 'paiement');
  const [selectedFeeId, setSelectedFeeId] = useState(paymentFees[0]?.id || '');
  const [amount, setAmount] = useState(25000);
  const [txSubmitted, setTxSubmitted] = useState(null);
  const [txForm, setTxForm] = useState({
    customerName: '',
    customerPhone: '',
    provider: paymentFees[0]?.provider || 'MTN Mobile Money',
    operationType: 'Demande de recharge / paiement',
    notes: '',
  });

  const activeFee = useMemo(
    () => paymentFees.find((f) => f.id === selectedFeeId) || paymentFees[0],
    [paymentFees, selectedFeeId]
  );

  const simulation = useMemo(() => {
    const val = Math.max(0, Number(amount) || 0);
    if (!activeFee) return { amount: val, fee: 0, total: val };
    const percentFee = Math.round((val * Number(activeFee.ratePercent || 0)) / 100);
    const totalFee = percentFee + Number(activeFee.fixedFee || 0);
    return {
      amount: val,
      percentFee,
      fixedFee: Number(activeFee.fixedFee || 0),
      fee: totalFee,
      total: val + totalFee,
    };
  }, [activeFee, amount]);

  const scrollToSolutions = () => {
    simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTxSubmit = (e) => {
    e.preventDefault();
    if (!txForm.customerName.trim() || !txForm.customerPhone.trim()) return;
    const order = onSubmitOrder({
      customerName: txForm.customerName.trim(),
      customerPhone: txForm.customerPhone.trim(),
      customerEmail: '',
      city: 'Brazzaville',
      paymentMethod: txForm.provider,
      promoCode: '',
      discountAmount: 0,
      subtotal: simulation.amount,
      total: simulation.total,
      notes: `${txForm.operationType} — Montant principal : ${formatFCFA(simulation.amount)}, Frais indicatifs : ${formatFCFA(simulation.fee)}. ${txForm.notes}`,
      items: [
        {
          id: `tx-${txForm.provider}`,
          name: `${txForm.operationType} (${txForm.provider})`,
          price: simulation.total,
          quantity: 1,
        },
      ],
    });
    setTxSubmitted(order);
    setTxForm({ ...txForm, notes: '' });
  };

  return (
    <>
      {/* En-tête éditorial asymétrique */}
      <section className="section section-white" style={{ borderBottom: '1px solid var(--border)', paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
        <div className="container">
          <div className="payment-hero-split">
            <Reveal>
              <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.15rem)', marginBottom: '1rem', maxWidth: '15ch' }}>
                Vos paiements, en toute simplicité.
              </h1>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '48ch' }}>
                Découvrez des solutions de paiement adaptées à vos besoins, avec des prestataires autorisés et des parcours simples.
              </p>

              <ul className="payment-benefit-list">
                <li>
                  <Check size={18} color="#158F6A" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>Estimation claire des frais indicatifs en FCFA avant validation.</span>
                </li>
                <li>
                  <Check size={18} color="#158F6A" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>Exécution exclusivement via des prestataires partenaires agréés.</span>
                </li>
                <li>
                  <Check size={18} color="#158F6A" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>Aucune donnée bancaire sensible ni code PIN stocké sur le site.</span>
                </li>
              </ul>

              <button type="button" className="btn btn-gold btn-lg" onClick={scrollToSolutions}>
                Découvrir les solutions
                <ArrowRight size={18} aria-hidden="true" />
              </button>

              <div className="payment-logos-bar" aria-label="Moyens de paiement envisagés">
                <div className="payment-logo-tile" title="MTN Mobile Money">
                  <img src="/assets/brands/mtn.svg" alt="MTN Mobile Money" width={28} height={28} style={{ height: '26px' }} translate="no" />
                </div>
                <div className="payment-logo-tile" title="Airtel Money">
                  <img src="/assets/brands/airtel.svg" alt="Airtel Money" width={24} height={24} style={{ height: '24px' }} translate="no" />
                </div>
                <div className="payment-logo-tile" title="Visa">
                  <img src="/assets/brands/visa.svg" alt="Visa" width={54} height={18} style={{ height: '16px' }} translate="no" />
                </div>
                <div className="payment-logo-tile" title="Mastercard">
                  <img src="/assets/brands/mastercard.svg" alt="Mastercard" width={34} height={26} style={{ height: '24px' }} translate="no" />
                </div>
              </div>
            </Reveal>

            <PaymentFlowVisual />
          </div>
        </div>
      </section>

      {/* Simulateur & Demande */}
      <section ref={simulatorRef} className="section" style={{ scrollMarginTop: '88px' }}>
        <div className="container">
          <StaggerGroup className="grid grid-3 mb-4">
            {paymentServices.map((svc) => (
              <StaggerItem key={svc.id}>
                <ServiceCard service={svc} onAddToCart={onAddToCart} />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="grid grid-2 mt-4" style={{ alignItems: 'start', gap: '2rem', paddingTop: '1rem' }}>
            <Reveal className="card">
              <div className="flex items-center gap-3 mb-3">
                <div className="icon-box icon-box-gold">
                  <Calculator size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.25rem' }}>Simulateur de frais indicatifs</h2>
                  <p className="text-muted" style={{ fontSize: '0.84rem' }}>
                    Calculez votre total estimé avant toute confirmation.
                  </p>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="sim-provider">Prestataire envisagé</label>
                <select
                  id="sim-provider"
                  className="form-select"
                  value={selectedFeeId}
                  onChange={(e) => {
                    setSelectedFeeId(e.target.value);
                    const found = paymentFees.find((f) => f.id === e.target.value);
                    if (found) setTxForm((prev) => ({ ...prev, provider: found.provider }));
                  }}
                >
                  {paymentFees.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.provider} — {f.ratePercent}% + {formatFCFA(f.fixedFee)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="sim-amount">Montant de l’opération (FCFA)</label>
                <input
                  id="sim-amount"
                  type="number"
                  min="500"
                  step="500"
                  className="form-input tabular"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                {activeFee && (
                  <span className="form-hint">
                    Tranche indicative&nbsp;: {formatFCFA(activeFee.minAmount)} à {formatFCFA(activeFee.maxAmount)} • Délai&nbsp;: {activeFee.delay}
                  </span>
                )}
              </div>

              <div style={{ background: 'var(--navy-900)', color: '#fff', borderRadius: '14px', padding: '1.35rem', marginTop: '1.1rem' }}>
                <div className="flex justify-between mb-2" style={{ fontSize: '0.9rem', color: 'rgba(247,248,250,0.78)' }}>
                  <span>Montant principal</span>
                  <span className="tabular">{formatFCFA(simulation.amount)}</span>
                </div>
                <div className="flex justify-between mb-2" style={{ fontSize: '0.9rem', color: 'rgba(247,248,250,0.78)' }}>
                  <span>Frais indicatifs ({activeFee?.ratePercent}% + {formatFCFA(activeFee?.fixedFee)})</span>
                  <span className="tabular">{formatFCFA(simulation.fee)}</span>
                </div>
                <div className="flex justify-between" style={{ paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.14)', fontSize: '1.2rem', fontWeight: 800, color: '#E6C67E' }}>
                  <span>Total estimé</span>
                  <span className="tabular">{formatFCFA(simulation.total)}</span>
                </div>
              </div>

              <div className="info-box mt-3" style={{ fontSize: '0.82rem' }}>
                <Info size={16} color="#183B63" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>
                  Les frais exacts sont confirmés par écrit selon le barème officiel du prestataire agréé avant tout paiement.
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="card">
              <div className="flex items-center gap-3 mb-3">
                <div className="icon-box">
                  <CreditCard size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.25rem' }}>Demande de transaction</h2>
                  <p className="text-muted" style={{ fontSize: '0.84rem' }}>
                    Enregistrez votre demande pour un accompagnement assisté.
                  </p>
                </div>
              </div>

              {txSubmitted ? (
                <div style={{ padding: '1.25rem', background: 'var(--emerald-100)', borderRadius: '14px', border: '1px solid rgba(32,184,137,0.35)' }}>
                  <div className="flex items-center gap-2 mb-2" style={{ color: 'var(--emerald-600)' }}>
                    <ShieldCheck size={20} aria-hidden="true" />
                    <strong>Demande enregistrée&nbsp;: {txSubmitted.id}</strong>
                  </div>
                  <p style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--navy-900)' }}>
                    Total estimé&nbsp;: <strong className="tabular">{formatFCFA(txSubmitted.total)}</strong>. Aucun
                    prélèvement n’a été effectué ; notre équipe vous contactera pour la validation.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        settings.whatsapp,
                        `Bonjour NNN PAY, je souhaite valider ma demande de transaction ${txSubmitted.id} (${txSubmitted.paymentMethod}) d'un total estimé de ${formatFCFA(txSubmitted.total)}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm"
                    >
                      <MessageCircle size={15} aria-hidden="true" /> Confirmer sur WhatsApp
                    </a>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setTxSubmitted(null)}>
                      Nouvelle demande
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleTxSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="tx-name">Nom complet *</label>
                      <input
                        id="tx-name"
                        name="name"
                        autoComplete="name"
                        className="form-input"
                        placeholder="Ex. Jean-Paul Makaya…"
                        value={txForm.customerName}
                        onChange={(e) => setTxForm({ ...txForm, customerName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="tx-phone">Téléphone / WhatsApp *</label>
                      <input
                        id="tx-phone"
                        name="tel"
                        type="tel"
                        autoComplete="tel"
                        className="form-input"
                        placeholder="06 XX XX XXX…"
                        value={txForm.customerPhone}
                        onChange={(e) => setTxForm({ ...txForm, customerPhone: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="tx-provider">Prestataire</label>
                      <select
                        id="tx-provider"
                        className="form-select"
                        value={txForm.provider}
                        onChange={(e) => setTxForm({ ...txForm, provider: e.target.value })}
                      >
                        {paymentFees.map((f) => (
                          <option key={f.id} value={f.provider}>{f.provider}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="tx-op">Type de demande</label>
                      <select
                        id="tx-op"
                        className="form-select"
                        value={txForm.operationType}
                        onChange={(e) => setTxForm({ ...txForm, operationType: e.target.value })}
                      >
                        <option value="Demande de recharge / paiement">Recharge / paiement</option>
                        <option value="Assistance transfert">Assistance transfert</option>
                        <option value="Règlement de facture numérique">Facture numérique</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="tx-notes">Détails complémentaires</label>
                    <textarea
                      id="tx-notes"
                      className="form-textarea"
                      placeholder="Précisez votre besoin (ne saisissez jamais de code PIN ou mot de passe)…"
                      value={txForm.notes}
                      onChange={(e) => setTxForm({ ...txForm, notes: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn btn-gold w-full">
                    Enregistrer la demande ({formatFCFA(simulation.total)})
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
