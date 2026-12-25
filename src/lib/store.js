/**
 * Couche de persistance locale (Phase 1 MVP).
 * Isolée ici afin de pouvoir migrer facilement vers Supabase / Firebase / API REST en Phase 2.
 */

import {
  DEFAULT_ORDERS,
  DEFAULT_PAYMENT_FEES,
  DEFAULT_PROMOS,
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  DEFAULT_TICKETS,
} from '../data/seedData';

const STORAGE_KEY = 'nnn_pay_state_v1';
const ADMIN_SESSION_KEY = 'nnn_pay_admin_session_v1';

export function getInitialState() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    settings: DEFAULT_SETTINGS,
    services: DEFAULT_SERVICES,
    promos: DEFAULT_PROMOS,
    paymentFees: DEFAULT_PAYMENT_FEES,
    orders: DEFAULT_ORDERS,
    tickets: DEFAULT_TICKETS,
    notifications: [
      {
        id: 'notif-welcome',
        createdAt: new Date().toISOString(),
        type: 'info',
        message: 'Bienvenue sur NNN PAY v1.0 (MVP). Les commandes de démonstration sont visibles dans l’espace Admin.',
        read: false,
      },
    ],
    pageViews: {
      accueil: 128,
      paiements: 46,
      streaming: 84,
      services: 52,
      tarifs: 67,
      apropos: 29,
      contact: 41,
    },
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialState();
    const parsed = JSON.parse(raw);
    const base = getInitialState();
    return {
      ...base,
      ...parsed,
      settings: {
        ...base.settings,
        ...(parsed.settings || {}),
        socials: {
          ...base.settings.socials,
          ...(parsed.settings?.socials || {}),
        },
      },
      pageViews: {
        ...base.pageViews,
        ...(parsed.pageViews || {}),
      },
    };
  } catch {
    return getInitialState();
  }
}

export function saveState(state) {
  try {
    const payload = {
      ...state,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.warn('Impossible de sauvegarder dans localStorage :', err);
  }
}

export function resetState() {
  const fresh = getInitialState();
  saveState(fresh);
  return fresh;
}

export function exportStateAsJson(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `nnn-pay-sauvegarde-${stamp}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function isAdminAuthenticated() {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(value) {
  try {
    if (value) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    } else {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // Ignorer si indisponible
  }
}
