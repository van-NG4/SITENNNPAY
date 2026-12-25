import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { MOTION_EASE } from './MotionPrimitives';

/**
 * Illustration éditoriale de flux de paiement numérique.
 * Deux interfaces flottantes reliées par des lignes de transfert subtiles.
 * IMPORTANT : aucun faux statut de paiement réussi — affiche explicitement un parcours indicatif.
 */
export default function PaymentFlowVisual() {
  const reduced = useReducedMotion();

  return (
    <div className="payment-flow-stage" aria-label="Schéma illustratif d'un parcours de paiement via prestataire agréé">
      {/* Lignes lumineuses SVG reliant les interfaces */}
      <svg
        className="payment-flow-lines"
        viewBox="0 0 520 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="payFlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D5AD58" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#D5AD58" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#20B889" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path
          d="M 110 140 C 210 140, 240 245, 360 245"
          stroke="url(#payFlowGrad)"
          strokeWidth="2"
          className="arc-dash"
        />
        <path
          d="M 110 155 C 215 210, 290 110, 410 110"
          stroke="rgba(247,248,250,0.16)"
          strokeWidth="1.2"
          strokeDasharray="5 7"
        />
        <circle cx="110" cy="140" r="5" fill="#D5AD58" />
        <circle cx="360" cy="245" r="5" fill="#20B889" />
      </svg>

      {/* Interface flottante 1 : Émission (Mobile Money) */}
      <motion.div
        className="flow-card flow-card-source"
        initial={reduced ? false : { opacity: 0, x: -20, y: 12 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={reduced ? undefined : { y: -4 }}
        transition={{ duration: 0.55, ease: MOTION_EASE }}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="flow-card-tag">Source envisagée</span>
          <div className="flex items-center gap-2">
            <img src="/assets/brands/mtn.svg" alt="MTN" width={26} height={26} className="flow-logo-square" translate="no" />
            <img src="/assets/brands/airtel.svg" alt="Airtel" width={22} height={22} className="flow-logo-square" translate="no" />
          </div>
        </div>
        <div className="flow-card-title">Mobile Money</div>
        <p className="flow-card-note">Estimation transparente des frais avant validation par l’opérateur agréé.</p>
        <div className="flow-card-meta">
          <span>Devise</span>
          <strong className="tabular">FCFA (XAF)</strong>
        </div>
      </motion.div>

      {/* Indicateur central discret */}
      <motion.div
        className="flow-relay-pill"
        initial={reduced ? false : { opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, delay: 0.18, ease: MOTION_EASE }}
      >
        <ShieldCheck size={15} color="#20B889" aria-hidden="true" />
        <span>Canal agréé &amp; HTTPS</span>
        <ArrowRight size={14} color="#E6C67E" aria-hidden="true" />
      </motion.div>

      {/* Interface flottante 2 : Destination / Passerelle */}
      <motion.div
        className="flow-card flow-card-target"
        initial={reduced ? false : { opacity: 0, x: 20, y: -10 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={reduced ? undefined : { y: -4 }}
        transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE }}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="flow-card-tag flow-card-tag-emerald">Parcours indicatif</span>
          <div className="flex items-center gap-2">
            <img src="/assets/brands/visa.svg" alt="Visa" width={38} height={12} style={{ height: '12px', width: 'auto' }} translate="no" />
            <img src="/assets/brands/mastercard.svg" alt="Mastercard" width={26} height={20} style={{ height: '18px', width: 'auto' }} translate="no" />
          </div>
        </div>
        <div className="flow-card-title">Redirection sécurisée</div>
        <p className="flow-card-note">
          Aucune donnée de carte ni code PIN n’est collecté ou stocké sur NNN PAY.
        </p>
        <div className="flow-card-meta">
          <span>Étape</span>
          <strong>Confirmation requise</strong>
        </div>
      </motion.div>
    </div>
  );
}
