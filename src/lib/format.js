/**
 * Utilitaires de formatage et d'intégration (FCFA, dates, WhatsApp, hachage sécurisé).
 */

export function formatFCFA(amount) {
  const num = Number(amount) || 0;
  return `${Math.round(num).toLocaleString('fr-FR')} FCFA`;
}

export function formatDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatShortDate(isoString) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function sanitizePhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return '242067170262';
  if (digits.startsWith('242')) return digits;
  if (digits.startsWith('0')) return `242${digits.slice(1)}`;
  return `242${digits}`;
}

export function buildWhatsAppUrl(phone, message) {
  const target = sanitizePhone(phone);
  const text = encodeURIComponent(message || '');
  return `https://wa.me/${target}?text=${text}`;
}

export function generateId(prefix = 'NNN') {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const stamp = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${stamp}${rand}`;
}

/**
 * Hachage SHA-256 côté client via Web Crypto API (avec repli simple si indisponible en HTTP non sécurisé).
 */
export async function sha256(message) {
  try {
    if (window.crypto && window.crypto.subtle) {
      const msgBuffer = new TextEncoder().encode(message);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    // Repli ci-dessous
  }
  let h = 2166136261;
  for (let i = 0; i < message.length; i += 1) {
    h ^= message.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fb-${(h >>> 0).toString(16)}`;
}

export const ORDER_STATUS_META = {
  en_attente: { label: 'En attente', className: 'badge-warning' },
  paiement_a_verifier: { label: 'Paiement à vérifier', className: 'badge-info' },
  confirmee: { label: 'Confirmée', className: 'badge-gold' },
  en_cours: { label: 'En traitement', className: 'badge-info' },
  livree: { label: 'Livrée / Activée', className: 'badge-success' },
  annulee: { label: 'Annulée', className: 'badge-danger' },
};

export const AVAILABILITY_META = {
  disponible: { label: 'Disponible', className: 'badge-success' },
  sur_confirmation: { label: 'Sur confirmation', className: 'badge-gold' },
  bientot: { label: 'Bientôt disponible', className: 'badge-neutral' },
};

export const CATEGORY_LABELS = {
  paiement: 'Paiements & Transferts',
  streaming: 'Streaming & Divertissement',
  numerique: 'Services Numériques',
};
