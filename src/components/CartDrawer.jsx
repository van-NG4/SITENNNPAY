import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, formatFCFA } from '../lib/format';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  promos,
  settings,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onSubmitOrder,
  onNavigate,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [step, setStep] = useState('cart'); // cart | checkout | success
  const [lastOrder, setLastOrder] = useState(null);

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    city: 'Brazzaville',
    paymentMethod: 'MTN Mobile Money',
    notes: '',
  });
  const [formError, setFormError] = useState('');

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo || !appliedPromo.active) return 0;
    return Math.round((subtotal * Number(appliedPromo.discountPercent || 0)) / 100);
  }, [appliedPromo, subtotal]);

  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    setPromoError('');
    if (!code) return;
    const found = promos.find((p) => p.code.toUpperCase() === code && p.active);
    if (!found) {
      setAppliedPromo(null);
      setPromoError('Code promotionnel invalide ou expiré.');
      return;
    }
    setAppliedPromo(found);
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    setFormError('');
    if (!form.customerName.trim() || !form.customerPhone.trim()) {
      setFormError('Veuillez renseigner votre nom complet et votre numéro de téléphone / WhatsApp.');
      return;
    }
    if (cart.length === 0) {
      setFormError('Votre panier est vide.');
      return;
    }

    const order = onSubmitOrder({
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.trim(),
      customerEmail: form.customerEmail.trim(),
      city: form.city.trim() || 'Brazzaville',
      paymentMethod: form.paymentMethod,
      notes: form.notes.trim(),
      promoCode: appliedPromo ? appliedPromo.code : '',
      discountAmount,
      subtotal,
      total,
      items: cart.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
    });

    setLastOrder(order);
    setStep('success');
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
  };

  const handleClose = () => {
    if (step === 'success') setStep('cart');
    onClose();
  };

  const buildOrderWhatsApp = (order) => {
    const lines = order.items
      .map((i) => `- ${i.name} x${i.quantity} : ${formatFCFA(i.price * i.quantity)}`)
      .join('\n');
    return buildWhatsAppUrl(
      settings.whatsapp,
      `Bonjour ${settings.shortName},\nJe viens d’enregistrer la commande ${order.id}.\n\nClient : ${order.customerName} (${order.customerPhone})\nVille : ${order.city}\nPaiement souhaité : ${order.paymentMethod}\n\nArticles :\n${lines}\n\nTotal : ${formatFCFA(order.total)}\n${order.notes ? `Note : ${order.notes}\n` : ''}Merci de confirmer la disponibilité et la procédure de paiement.`
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="overlay"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Panier et commande"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="drawer"
            onClick={(e) => e.stopPropagation()}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
        <div className="drawer-header">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} color="#E9C95D" />
            <h3 style={{ color: '#FFFFFF', fontSize: '1.08rem' }}>
              {step === 'cart' && 'Votre récapitulatif'}
              {step === 'checkout' && 'Finaliser la commande'}
              {step === 'success' && 'Commande enregistrée'}
            </h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer le panier"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              color: '#FFFFFF',
              borderRadius: '8px',
              width: '34px',
              height: '34px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {step === 'success' && lastOrder && (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: '50%',
                  background: '#E7F7F0',
                  color: '#0D8A5A',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1rem',
                }}
              >
                <CheckCircle2 size={38} />
              </div>
              <h3 style={{ marginBottom: '0.4rem' }}>Merci, {lastOrder.customerName} !</h3>
              <p className="text-muted" style={{ fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                Votre demande a bien été transmise à l’espace administrateur NNN PAY.
              </p>

              <div className="card" style={{ textAlign: 'left', marginBottom: '1.25rem', background: '#F7F8FC' }}>
                <div className="flex justify-between mb-2" style={{ fontSize: '0.88rem' }}>
                  <span className="text-muted">Référence</span>
                  <strong style={{ color: '#0A1628' }}>{lastOrder.id}</strong>
                </div>
                <div className="flex justify-between mb-2" style={{ fontSize: '0.88rem' }}>
                  <span className="text-muted">Moyen souhaité</span>
                  <strong>{lastOrder.paymentMethod}</strong>
                </div>
                <div className="flex justify-between" style={{ fontSize: '0.98rem' }}>
                  <span className="text-muted">Montant total estimé</span>
                  <strong style={{ color: '#A68218' }}>{formatFCFA(lastOrder.total)}</strong>
                </div>
              </div>

              <a
                href={buildOrderWhatsApp(lastOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full mb-2"
              >
                <MessageCircle size={18} />
                Confirmer sur WhatsApp Business
              </a>
              <button
                type="button"
                className="btn btn-outline w-full"
                onClick={() => {
                  handleClose();
                  onNavigate('suivi');
                }}
              >
                Suivre ma commande
              </button>
              <p className="form-hint mt-3">
                Aucun paiement n’a encore été prélevé. Notre équipe confirmera la disponibilité et les frais éventuels
                avant toute redirection vers un prestataire agréé.
              </p>
            </div>
          )}

          {step === 'cart' && (
            <>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <ShoppingBag size={44} color="#CBD5E1" style={{ margin: '0 auto 1rem' }} />
                  <h4 style={{ marginBottom: '0.4rem' }}>Votre panier est vide</h4>
                  <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                    Découvrez nos services numériques, offres de paiement assisté et abonnements de divertissement.
                  </p>
                  <button
                    type="button"
                    className="btn btn-navy"
                    onClick={() => {
                      handleClose();
                      onNavigate('tarifs');
                    }}
                  >
                    Consulter nos tarifs
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        style={{
                          border: '1px solid var(--border)',
                          borderRadius: '12px',
                          padding: '0.9rem',
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '0.75rem',
                          background: '#FFFFFF',
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.name}</div>
                          <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                            {formatFCFA(item.price)} • {item.duration}
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{ padding: '0.28rem 0.5rem' }}
                              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                              aria-label="Diminuer la quantité"
                            >
                              <Minus size={14} />
                            </button>
                            <strong style={{ minWidth: '22px', textAlign: 'center', fontSize: '0.88rem' }}>
                              {item.quantity}
                            </strong>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              style={{ padding: '0.28rem 0.5rem' }}
                              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                              aria-label="Augmenter la quantité"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                          <strong style={{ fontSize: '0.92rem', color: '#0A1628' }}>
                            {formatFCFA(item.price * item.quantity)}
                          </strong>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label="Supprimer l'article"
                            style={{ background: 'none', border: 'none', color: '#C03232', cursor: 'pointer', padding: '0.2rem' }}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Code promo */}
                  <div style={{ marginTop: '1.25rem', padding: '1rem', borderRadius: '12px', background: '#F7F8FC', border: '1px solid var(--border)' }}>
                    <label className="form-label flex items-center gap-1" htmlFor="promo-code-input">
                      <Tag size={15} color="#A68218" />
                      Code promotionnel
                    </label>
                    <div className="flex gap-2 mt-1">
                      <input
                        id="promo-code-input"
                        type="text"
                        className="form-input"
                        placeholder="Ex. BIENVENUE10"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                      />
                      <button type="button" className="btn btn-navy btn-sm" onClick={handleApplyPromo}>
                        Appliquer
                      </button>
                    </div>
                    {promoError && (
                      <div style={{ color: '#C03232', fontSize: '0.8rem', marginTop: '0.4rem' }}>{promoError}</div>
                    )}
                    {appliedPromo && (
                      <div style={{ color: '#0D8A5A', fontSize: '0.82rem', marginTop: '0.4rem', fontWeight: 600 }}>
                        Code {appliedPromo.code} appliqué (-{appliedPromo.discountPercent} %)
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="nnn-checkout-form" onSubmit={handleOrderSubmit}>
              <div className="compliance-box mb-3" style={{ fontSize: '0.82rem' }}>
                <ShieldCheck size={18} color="#A68218" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>
                  Aucune donnée bancaire sensible n’est demandée ici. Le paiement s’effectue après validation via un
                  prestataire agréé.
                </span>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-name">Nom complet *</label>
                <input
                  id="chk-name"
                  className="form-input"
                  placeholder="Ex. Jean-Paul Makaya"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-phone">Téléphone / WhatsApp *</label>
                  <input
                    id="chk-phone"
                    className="form-input"
                    placeholder="06 XX XX XXX"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="chk-city">Ville</label>
                  <input
                    id="chk-city"
                    className="form-input"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-email">Adresse e-mail (optionnel)</label>
                <input
                  id="chk-email"
                  type="email"
                  className="form-input"
                  placeholder="votre@email.com"
                  value={form.customerEmail}
                  onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-payment">Moyen de paiement souhaité</label>
                <select
                  id="chk-payment"
                  className="form-select"
                  value={form.paymentMethod}
                  onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                >
                  <option value="MTN Mobile Money">MTN Mobile Money (partenaire agréé)</option>
                  <option value="Airtel Money">Airtel Money (partenaire agréé)</option>
                  <option value="Carte Visa / Mastercard (redirection)">Carte Visa / Mastercard (selon disponibilité)</option>
                  <option value="À confirmer avec un conseiller">À confirmer avec un conseiller</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="chk-notes">Précisions (numéro décodeur, besoin spécifique…)</label>
                <textarea
                  id="chk-notes"
                  className="form-textarea"
                  placeholder="Ex. Bouquet souhaité, horaire de contact préféré..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  style={{ minHeight: '85px' }}
                />
              </div>

              {formError && (
                <div style={{ color: '#C03232', fontSize: '0.84rem', marginBottom: '0.75rem' }}>{formError}</div>
              )}
            </form>
          )}
        </div>

        {step !== 'success' && cart.length > 0 && (
          <div className="drawer-footer">
            <div className="flex justify-between mb-1" style={{ fontSize: '0.88rem' }}>
              <span className="text-muted">Sous-total</span>
              <span>{formatFCFA(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between mb-1" style={{ fontSize: '0.88rem', color: '#0D8A5A', fontWeight: 600 }}>
                <span>Remise ({appliedPromo?.code})</span>
                <span>-{formatFCFA(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between mb-3" style={{ fontSize: '1.12rem', fontWeight: 800, paddingTop: '0.4rem', borderTop: '1px solid var(--border)' }}>
              <span>Total estimé</span>
              <span style={{ color: '#0A1628' }}>{formatFCFA(total)}</span>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                className="btn btn-gold w-full"
                onClick={() => setStep('checkout')}
              >
                Passer la commande
              </button>
            ) : (
              <div className="flex gap-2">
                <button type="button" className="btn btn-outline" onClick={() => setStep('cart')}>
                  Retour
                </button>
                <button type="submit" form="nnn-checkout-form" className="btn btn-gold" style={{ flex: 1 }}>
                  Confirmer la demande
                </button>
              </div>
            )}
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
