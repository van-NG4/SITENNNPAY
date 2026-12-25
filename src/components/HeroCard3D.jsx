import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Globe2, ShieldCheck, Wifi } from 'lucide-react';

/**
 * Illustration digitale Hero : carte Fintech 3D inclinable au pointeur,
 * arcs de transfert international et puces glassmorphiques discrètes.
 */
export default function HeroCard3D() {
  const stageRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 22,
  });
  const shineX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-36, 36]), {
    stiffness: 150,
    damping: 24,
  });

  const handlePointerMove = (e) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="hero-visual-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Illustration de carte numérique NNN PAY"
    >
      {/* Arcs vectoriels évoquant les transferts internationaux */}
      <svg
        className="hero-transfer-arcs"
        viewBox="0 0 560 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="arcGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D5AD58" stopOpacity="0" />
            <stop offset="45%" stopColor="#E6C67E" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#20B889" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="280" cy="220" rx="235" ry="155" transform="rotate(-12 280 220)" stroke="rgba(213,173,88,0.16)" strokeWidth="1" />
        <ellipse cx="280" cy="220" rx="195" ry="115" transform="rotate(14 280 220)" stroke="rgba(247,248,250,0.09)" strokeWidth="1" />
        <path
          d="M 65 255 Q 250 40 495 160"
          stroke="url(#arcGold)"
          strokeWidth="1.5"
          className="arc-dash"
        />
        <path
          d="M 95 130 Q 290 385 485 265"
          stroke="url(#arcGold)"
          strokeWidth="1.2"
          className="arc-dash"
          style={{ animationDuration: '18s' }}
        />
        <circle cx="95" cy="130" r="3.5" fill="#D5AD58" />
        <circle cx="495" cy="160" r="3.5" fill="#20B889" />
        <circle cx="65" cy="255" r="2.8" fill="#E6C67E" />
      </svg>

      {/* Carte 3D inclinable */}
      <motion.div
        className="card-3d-wrapper"
        style={prefersReduced ? undefined : { rotateX, rotateY }}
        initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
      >
        <div className="fintech-card-3d">
          <motion.div
            className="fintech-card-shine"
            style={prefersReduced ? undefined : { x: shineX }}
            aria-hidden="true"
          />

          {/* Ligne supérieure */}
          <div className="flex items-center justify-between" style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <svg width="28" height="28" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="60" height="60" rx="14" fill="rgba(7,20,38,0.8)" stroke="#D5AD58" strokeWidth="3" />
                <path d="M22 42V22L42 42V22" stroke="#E6C67E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span translate="no" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '0.96rem', letterSpacing: '0.06em' }}>
                NNN <span style={{ color: '#D5AD58' }}>PAY</span>
              </span>
            </div>

            <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', color: 'rgba(247,248,250,0.68)', textTransform: 'uppercase' }}>
              Virtual Pass
            </span>
          </div>

          {/* Puce & sans contact */}
          <div className="flex items-center gap-3" style={{ position: 'relative', zIndex: 1, margin: 'auto 0' }}>
            <div className="fintech-card-chip" aria-hidden="true" />
            <Wifi size={19} style={{ transform: 'rotate(90deg)', color: 'rgba(243,223,174,0.75)' }} aria-hidden="true" />
          </div>

          {/* Numéro & pied de carte */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="fintech-card-number">•••• &nbsp;•••• &nbsp;•••• &nbsp;2420</div>
            <div className="flex items-center justify-between mt-2" style={{ fontSize: '0.74rem', color: 'rgba(247,248,250,0.72)' }}>
              <span>NEXT NETWORK NATION</span>
              <span style={{ color: '#E6C67E', fontWeight: 700, letterSpacing: '0.06em' }}>BRAZZAVILLE • XAF</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Puces glassmorphiques subtiles */}
      <motion.div
        className="floating-glass-chip chip-top"
        initial={prefersReduced ? false : { opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="icon-box-emerald" style={{ width: 32, height: 32, borderRadius: 9, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <ShieldCheck size={16} aria-hidden="true" />
        </div>
        <div>
          <strong>Paiements agréés</strong>
          <span>Zero stockage bancaire</span>
        </div>
      </motion.div>

      <motion.div
        className="floating-glass-chip chip-bottom"
        initial={prefersReduced ? false : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(213,173,88,0.16)', color: '#E6C67E', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <Globe2 size={16} aria-hidden="true" />
        </div>
        <div>
          <strong>Réseau sans frontières</strong>
          <span>Congo &amp; international</span>
        </div>
      </motion.div>
    </div>
  );
}
