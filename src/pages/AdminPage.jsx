import React, { useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Download,
  Headphones,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CATEGORY_LABELS,
  formatDate,
  formatFCFA,
  generateId,
  ORDER_STATUS_META,
  sha256,
} from '../lib/format';
import { exportStateAsJson } from '../lib/store';

export default function AdminPage({
  state,
  isAuthenticated,
  onLogin,
  onLogout,
  onUpdateState,
  onResetState,
  onNotify,
}) {
  const [tab, setTab] = useState('dashboard');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const fileInputRef = useRef(null);

  // Formulaire Service (ajout / édition)
  const emptyService = {
    id: '',
    category: 'numerique',
    name: '',
    provider: 'NNN PAY',
    price: 5000,
    oldPrice: '',
    duration: '1 mois',
    availability: 'sur_confirmation',
    featured: false,
    accent: '#D4AF37',
    description: '',
    conditions: '',
    featuresText: '',
  };
  const [serviceForm, setServiceForm] = useState(emptyService);
  const [editingServiceId, setEditingServiceId] = useState(null);

  // Formulaire Promo
  const [promoForm, setPromoForm] = useState({
    code: '',
    title: '',
    description: '',
    discountPercent: 10,
    validUntil: '2027-12-31',
    bannerVisible: false,
  });

  // Paramètres & sécurité
  const [settingsForm, setSettingsForm] = useState({
    companyName: state.settings.companyName,
    slogan: state.settings.slogan,
    phone: state.settings.phone,
    whatsapp: state.settings.whatsapp,
    email: state.settings.email,
    hours: state.settings.hours,
    location: state.settings.location,
    legalStatus: state.settings.legalStatus,
    analyticsId: state.settings.analyticsId || '',
    facebook: state.settings.socials?.facebook || '',
    instagram: state.settings.socials?.instagram || '',
    linkedin: state.settings.socials?.linkedin || '',
    tiktok: state.settings.socials?.tiktok || '',
  });
  const [newPassword, setNewPassword] = useState('');

  // KPIs
  const stats = useMemo(() => {
    const orders = state.orders || [];
    const confirmedRevenue = orders
      .filter((o) => o.paymentConfirmed || o.status === 'livree')
      .reduce((sum, o) => sum + Number(o.total || 0), 0);
    const pipelineRevenue = orders
      .filter((o) => o.status !== 'annulee')
      .reduce((sum, o) => sum + Number(o.total || 0), 0);
    const pendingCount = orders.filter((o) => o.status === 'en_attente' || o.status === 'paiement_a_verifier').length;
    const uniqueCustomers = new Set(orders.map((o) => o.customerPhone || o.customerName)).size;
    const openTickets = (state.tickets || []).filter((t) => t.status === 'ouvert').length;

    const byStatus = [
      { key: 'en_attente', label: 'Attente', count: orders.filter((o) => o.status === 'en_attente').length },
      { key: 'paiement_a_verifier', label: 'À vérif.', count: orders.filter((o) => o.status === 'paiement_a_verifier').length },
      { key: 'confirmee', label: 'Confirm.', count: orders.filter((o) => o.status === 'confirmee').length },
      { key: 'en_cours', label: 'En cours', count: orders.filter((o) => o.status === 'en_cours').length },
      { key: 'livree', label: 'Livrées', count: orders.filter((o) => o.status === 'livree').length },
    ];
    const maxCount = Math.max(1, ...byStatus.map((s) => s.count));

    return { confirmedRevenue, pipelineRevenue, pendingCount, uniqueCustomers, openTickets, byStatus, maxCount };
  }, [state.orders, state.tickets]);

  // Clients agrégés
  const customers = useMemo(() => {
    const map = new Map();
    for (const o of state.orders || []) {
      const key = o.customerPhone || o.customerName;
      const existing = map.get(key) || {
        name: o.customerName,
        phone: o.customerPhone,
        email: o.customerEmail,
        city: o.city,
        orderCount: 0,
        totalSpent: 0,
        lastOrderAt: o.createdAt,
      };
      existing.orderCount += 1;
      existing.totalSpent += Number(o.total || 0);
      if (new Date(o.createdAt) > new Date(existing.lastOrderAt)) {
        existing.lastOrderAt = o.createdAt;
      }
      map.set(key, existing);
    }
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [state.orders]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    const hash = await sha256(passwordInput.trim());
    if (hash === state.settings.adminPasswordHash) {
      onLogin();
      setPasswordInput('');
    } else {
      setLoginError('Mot de passe incorrect. Veuillez réessayer.');
    }
  };

  // === Actions Services ===
  const handleSaveService = (e) => {
    e.preventDefault();
    if (!serviceForm.name.trim()) return;
    const payload = {
      id: editingServiceId || generateId('SVC').toLowerCase(),
      category: serviceForm.category,
      name: serviceForm.name.trim(),
      provider: serviceForm.provider.trim() || 'NNN PAY',
      price: Math.max(0, Number(serviceForm.price) || 0),
      oldPrice: serviceForm.oldPrice ? Number(serviceForm.oldPrice) : null,
      duration: serviceForm.duration.trim() || '1 mois',
      availability: serviceForm.availability,
      featured: Boolean(serviceForm.featured),
      accent: serviceForm.accent || '#D4AF37',
      description: serviceForm.description.trim(),
      conditions: serviceForm.conditions.trim(),
      features: serviceForm.featuresText
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean),
    };

    onUpdateState((prev) => ({
      ...prev,
      services: editingServiceId
        ? prev.services.map((s) => (s.id === editingServiceId ? payload : s))
        : [payload, ...prev.services],
    }));

    onNotify(editingServiceId ? 'Service mis à jour avec succès.' : 'Nouveau service ajouté au catalogue.', 'success');
    setServiceForm(emptyService);
    setEditingServiceId(null);
  };

  const handleEditService = (svc) => {
    setEditingServiceId(svc.id);
    setServiceForm({
      ...svc,
      oldPrice: svc.oldPrice || '',
      featuresText: (svc.features || []).join('\n'),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickPriceChange = (id, newPrice) => {
    const val = Math.max(0, Number(newPrice) || 0);
    onUpdateState((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, price: val } : s)),
    }));
  };

  const handleDeleteService = (id) => {
    onUpdateState((prev) => ({
      ...prev,
      services: prev.services.filter((s) => s.id !== id),
    }));
    onNotify('Service supprimé du catalogue.', 'warning');
  };

  // === Actions Promos ===
  const handleAddPromo = (e) => {
    e.preventDefault();
    if (!promoForm.code.trim() || !promoForm.title.trim()) return;
    const newPromo = {
      id: generateId('PRO'),
      code: promoForm.code.trim().toUpperCase(),
      title: promoForm.title.trim(),
      description: promoForm.description.trim(),
      discountPercent: Math.min(90, Math.max(1, Number(promoForm.discountPercent) || 5)),
      validUntil: promoForm.validUntil,
      active: true,
      bannerVisible: Boolean(promoForm.bannerVisible),
    };
    onUpdateState((prev) => ({
      ...prev,
      promos: [newPromo, ...prev.promos],
    }));
    setPromoForm({ code: '', title: '', description: '', discountPercent: 10, validUntil: '2027-12-31', bannerVisible: false });
    onNotify(`Promotion ${newPromo.code} ajoutée.`, 'success');
  };

  const handleTogglePromo = (id, field) => {
    onUpdateState((prev) => ({
      ...prev,
      promos: prev.promos.map((p) => {
        if (field === 'bannerVisible' && p.id !== id) return { ...p, bannerVisible: false };
        if (p.id !== id) return p;
        return { ...p, [field]: !p[field] };
      }),
    }));
  };

  const handleDeletePromo = (id) => {
    onUpdateState((prev) => ({
      ...prev,
      promos: prev.promos.filter((p) => p.id !== id),
    }));
    onNotify('Promotion supprimée.', 'warning');
  };

  // === Actions Commandes ===
  const handleOrderStatus = (id, status) => {
    onUpdateState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));
    onNotify(`Statut de ${id} mis à jour.`, 'success');
  };

  const handleTogglePayment = (id) => {
    onUpdateState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === id
          ? {
              ...o,
              paymentConfirmed: !o.paymentConfirmed,
              status: !o.paymentConfirmed && o.status === 'en_attente' ? 'confirmee' : o.status,
            }
          : o
      ),
    }));
    onNotify('Statut de paiement mis à jour.', 'success');
  };

  // === Actions Support ===
  const handleToggleTicket = (id) => {
    onUpdateState((prev) => ({
      ...prev,
      tickets: prev.tickets.map((t) =>
        t.id === id ? { ...t, status: t.status === 'ouvert' ? 'resolu' : 'ouvert' } : t
      ),
    }));
  };

  // === Paramètres & sauvegarde ===
  const handleSaveSettings = (e) => {
    e.preventDefault();
    onUpdateState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        companyName: settingsForm.companyName,
        slogan: settingsForm.slogan,
        phone: settingsForm.phone,
        whatsapp: settingsForm.whatsapp,
        email: settingsForm.email,
        hours: settingsForm.hours,
        location: settingsForm.location,
        legalStatus: settingsForm.legalStatus,
        analyticsId: settingsForm.analyticsId,
        socials: {
          facebook: settingsForm.facebook,
          instagram: settingsForm.instagram,
          linkedin: settingsForm.linkedin,
          tiktok: settingsForm.tiktok,
        },
      },
    }));
    onNotify('Paramètres de la plateforme enregistrés.', 'success');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.trim().length < 6) {
      onNotify('Le mot de passe doit contenir au moins 6 caractères.', 'warning');
      return;
    }
    const hash = await sha256(newPassword.trim());
    onUpdateState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        adminPasswordHash: hash,
      },
    }));
    setNewPassword('');
    onNotify('Mot de passe administrateur mis à jour (SHA-256).', 'success');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed.services || !parsed.settings) {
          onNotify('Fichier de sauvegarde invalide.', 'warning');
          return;
        }
        onUpdateState(() => parsed);
        onNotify('Sauvegarde restaurée avec succès.', 'success');
      } catch {
        onNotify('Impossible de lire ce fichier JSON.', 'warning');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  // === Écran de connexion sécurisé ===
  if (!isAuthenticated) {
    return (
      <section className="section" style={{ minHeight: '72vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '460px' }}>
          <div className="card" style={{ padding: '2.25rem', border: '1px solid rgba(212,175,55,0.45)', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div className="icon-box" style={{ margin: '0 auto 0.85rem', width: 56, height: 56 }}>
                <Lock size={26} />
              </div>
              <h1 style={{ fontSize: '1.45rem', marginBottom: '0.35rem' }}>Espace Administrateur</h1>
              <p className="text-muted" style={{ fontSize: '0.88rem' }}>
                Accès sécurisé réservé au propriétaire de {state.settings.shortName}.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="admin-pwd">Mot de passe administrateur</label>
                <input
                  id="admin-pwd"
                  type="password"
                  className="form-input"
                  placeholder="Saisissez le mot de passe"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                />
              </div>

              {loginError && (
                <div style={{ color: '#C03232', fontSize: '0.84rem', marginBottom: '0.9rem' }}>
                  {loginError}
                </div>
              )}

              <button type="submit" className="btn btn-gold w-full">
                <ShieldCheck size={18} /> Se connecter
              </button>
            </form>

            <div className="info-box mt-3" style={{ fontSize: '0.8rem' }}>
              <KeyRound size={16} color="#162D5A" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>
                <strong>Accès initial (démo MVP) :</strong> mot de passe <code>NNNPAY2026</code>. Modifiable
                immédiatement dans l’onglet <em>Paramètres &amp; Sécurité</em>. En production (Phase 2), cette
                authentification sera déplacée côté serveur.
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="admin-shell">
      <div className="container">
        {/* Barre supérieure Admin */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="kicker" style={{ marginBottom: '0.25rem' }}>Tableau de bord sécurisé</span>
            <h1 style={{ fontSize: '1.85rem' }}>Administration {state.settings.shortName}</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => exportStateAsJson(state)}>
              <Download size={15} /> Sauvegarder (JSON)
            </button>
            <button type="button" className="btn btn-navy btn-sm" onClick={onLogout}>
              <LogOut size={15} /> Déconnexion
            </button>
          </div>
        </div>

        {/* Navigation interne Admin */}
        <div className="tabs mb-4" style={{ width: '100%', overflowX: 'auto' }}>
          {[
            { id: 'dashboard', label: 'Statistiques', icon: BarChart3 },
            { id: 'orders', label: `Commandes (${stats.pendingCount} en att.)`, icon: ShoppingCart },
            { id: 'services', label: `Services & Prix (${state.services.length})`, icon: Package },
            { id: 'promos', label: 'Promotions', icon: Tag },
            { id: 'customers', label: `Clients (${customers.length})`, icon: Users },
            { id: 'support', label: `Assistance (${stats.openTickets})`, icon: Headphones },
            { id: 'settings', label: 'Paramètres', icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`tab-btn ${tab === item.id ? 'active' : ''}`}
                onClick={() => setTab(item.id)}
              >
                <Icon size={15} /> {item.label}
              </button>
            );
          })}
        </div>

        {/* === ONGLET 1 : TABLEAU DE BORD & STATISTIQUES === */}
        {tab === 'dashboard' && (
          <>
            <div className="admin-kpi-grid">
              <div className="kpi-card">
                <div className="kpi-label">Chiffre d’affaires confirmé</div>
                <div className="kpi-value" style={{ color: '#0D8A5A' }}>{formatFCFA(stats.confirmedRevenue)}</div>
                <div className="form-hint">Pipeline total : {formatFCFA(stats.pipelineRevenue)}</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Commandes à traiter</div>
                <div className="kpi-value" style={{ color: '#B57208' }}>{stats.pendingCount}</div>
                <div className="form-hint">Sur {state.orders.length} commande(s)</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Clients uniques</div>
                <div className="kpi-value">{stats.uniqueCustomers}</div>
                <div className="form-hint">Brazzaville &amp; autres villes</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Demandes d’assistance</div>
                <div className="kpi-value">{stats.openTickets}</div>
                <div className="form-hint">Ouvertes sur {state.tickets.length} ticket(s)</div>
              </div>
            </div>

            <div className="grid grid-2">
              <div className="card">
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.4rem' }}>Commandes par statut</h3>
                <p className="text-muted" style={{ fontSize: '0.84rem' }}>Suivi visuel de l’activité commerciale</p>
                <div className="admin-bar-chart">
                  {stats.byStatus.map((col) => (
                    <div key={col.key} className="admin-bar-col">
                      <strong style={{ fontSize: '0.82rem' }}>{col.count}</strong>
                      <div
                        className="admin-bar-fill"
                        style={{ height: `${Math.max(8, Math.round((col.count / stats.maxCount) * 120))}px` }}
                      />
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                        {col.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.4rem' }}>Fréquentation par rubrique (mesure locale)</h3>
                <p className="text-muted mb-3" style={{ fontSize: '0.84rem' }}>
                  Connectable à Google Analytics / Plausible dans Paramètres.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {Object.entries(state.pageViews || {}).map(([page, count]) => {
                    const max = Math.max(1, ...Object.values(state.pageViews || {}));
                    const pct = Math.round((Number(count) / max) * 100);
                    return (
                      <div key={page}>
                        <div className="flex justify-between" style={{ fontSize: '0.84rem', marginBottom: '0.2rem' }}>
                          <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>{page}</span>
                          <span>{count} vues</span>
                        </div>
                        <div style={{ height: 8, background: 'var(--navy-50)', borderRadius: 999, overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #0F2042, #D4AF37)' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {/* === ONGLET 2 : COMMANDES === */}
        {tab === 'orders' && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Réf. &amp; Date</th>
                  <th>Client</th>
                  <th>Articles</th>
                  <th>Total</th>
                  <th>Paiement</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {state.orders.map((order) => (
                  <tr key={order.id}>
                    <td>
                      <strong>{order.id}</strong>
                      <div className="text-muted" style={{ fontSize: '0.76rem' }}>{formatDate(order.createdAt)}</div>
                    </td>
                    <td>
                      <strong>{order.customerName}</strong>
                      <div className="text-muted" style={{ fontSize: '0.78rem' }}>{order.customerPhone} • {order.city}</div>
                    </td>
                    <td>
                      <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: '0.82rem' }}>
                        {order.items.map((it, idx) => (
                          <li key={idx}>{it.name} ×{it.quantity}</li>
                        ))}
                      </ul>
                      {order.notes && (
                        <div className="text-muted" style={{ fontSize: '0.76rem', marginTop: '0.25rem', maxWidth: '240px' }}>
                          Note : {order.notes}
                        </div>
                      )}
                    </td>
                    <td>
                      <strong>{formatFCFA(order.total)}</strong>
                      {order.promoCode && (
                        <div style={{ fontSize: '0.72rem', color: '#0D8A5A' }}>Code {order.promoCode}</div>
                      )}
                    </td>
                    <td>
                      <div style={{ fontSize: '0.8rem', marginBottom: '0.3rem' }}>{order.paymentMethod}</div>
                      <button
                        type="button"
                        className={`badge ${order.paymentConfirmed ? 'badge-success' : 'badge-warning'}`}
                        style={{ border: 'none', cursor: 'pointer' }}
                        onClick={() => handleTogglePayment(order.id)}
                      >
                        <CheckCircle2 size={12} />
                        {order.paymentConfirmed ? 'Payé / Confirmé' : 'Confirmer le paiement'}
                      </button>
                    </td>
                    <td>
                      <select
                        className="form-select"
                        style={{ padding: '0.4rem 0.6rem', fontSize: '0.8rem', minWidth: '150px' }}
                        value={order.status}
                        onChange={(e) => handleOrderStatus(order.id, e.target.value)}
                      >
                        {Object.entries(ORDER_STATUS_META).map(([k, v]) => (
                          <option key={k} value={k}>{v.label}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <a
                        href={buildWhatsAppUrl(
                          order.customerPhone,
                          `Bonjour ${order.customerName}, concernant votre commande ${order.id} sur NNN PAY (${formatFCFA(order.total)}), statut actuel : ${(ORDER_STATUS_META[order.status] || {}).label}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                        title="Notifier le client sur WhatsApp"
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* === ONGLET 3 : SERVICES & PRIX === */}
        {tab === 'services' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <form className="card" onSubmit={handleSaveService}>
              <div className="flex items-center justify-between mb-3">
                <h3 style={{ fontSize: '1.15rem' }}>
                  {editingServiceId ? 'Modifier le service' : 'Ajouter un nouveau service'}
                </h3>
                {editingServiceId && (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => {
                      setEditingServiceId(null);
                      setServiceForm(emptyService);
                    }}
                  >
                    Annuler l’édition
                  </button>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Nom du service *</label>
                  <input
                    className="form-input"
                    value={serviceForm.name}
                    onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Catégorie</label>
                  <select
                    className="form-select"
                    value={serviceForm.category}
                    onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                  >
                    <option value="paiement">Paiements &amp; Transferts</option>
                    <option value="streaming">Streaming &amp; Divertissement</option>
                    <option value="numerique">Services Numériques</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-4">
                <div className="form-group">
                  <label className="form-label">Prix (FCFA) *</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    value={serviceForm.price}
                    onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Ancien prix (barré)</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    placeholder="Optionnel"
                    value={serviceForm.oldPrice}
                    onChange={(e) => setServiceForm({ ...serviceForm, oldPrice: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Durée / unité</label>
                  <input
                    className="form-input"
                    value={serviceForm.duration}
                    onChange={(e) => setServiceForm({ ...serviceForm, duration: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Disponibilité</label>
                  <select
                    className="form-select"
                    value={serviceForm.availability}
                    onChange={(e) => setServiceForm({ ...serviceForm, availability: e.target.value })}
                  >
                    <option value="disponible">Disponible</option>
                    <option value="sur_confirmation">Sur confirmation</option>
                    <option value="bientot">Bientôt disponible</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-textarea"
                    style={{ minHeight: '78px' }}
                    value={serviceForm.description}
                    onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Avantages (1 par ligne)</label>
                  <textarea
                    className="form-textarea"
                    style={{ minHeight: '78px' }}
                    placeholder={'Support client francophone\nReçu officiel'}
                    value={serviceForm.featuresText}
                    onChange={(e) => setServiceForm({ ...serviceForm, featuresText: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="flex items-center gap-2" style={{ fontSize: '0.88rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={serviceForm.featured}
                    onChange={(e) => setServiceForm({ ...serviceForm, featured: e.target.checked })}
                  />
                  Mettre en avant (« Populaire »)
                </label>
                <button type="submit" className="btn btn-gold">
                  <Plus size={16} />
                  {editingServiceId ? 'Enregistrer les modifications' : 'Ajouter au catalogue'}
                </button>
              </div>
            </form>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Service</th>
                    <th>Catégorie</th>
                    <th>Prix direct (FCFA)</th>
                    <th>Disponibilité</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {state.services.map((svc) => (
                    <tr key={svc.id}>
                      <td>
                        <strong>{svc.name}</strong>
                        <div className="text-muted" style={{ fontSize: '0.78rem' }}>{svc.duration}</div>
                      </td>
                      <td>{CATEGORY_LABELS[svc.category]}</td>
                      <td>
                        <input
                          type="number"
                          min="0"
                          className="form-input"
                          style={{ width: '130px', padding: '0.38rem 0.6rem', fontWeight: 700 }}
                          value={svc.price}
                          onChange={(e) => handleQuickPriceChange(svc.id, e.target.value)}
                          aria-label={`Prix de ${svc.name}`}
                        />
                      </td>
                      <td>
                        <select
                          className="form-select"
                          style={{ padding: '0.38rem 0.6rem', fontSize: '0.82rem', minWidth: '150px' }}
                          value={svc.availability}
                          onChange={(e) =>
                            onUpdateState((prev) => ({
                              ...prev,
                              services: prev.services.map((s) =>
                                s.id === svc.id ? { ...s, availability: e.target.value } : s
                              ),
                            }))
                          }
                        >
                          <option value="disponible">Disponible</option>
                          <option value="sur_confirmation">Sur confirmation</option>
                          <option value="bientot">Bientôt disponible</option>
                        </select>
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button type="button" className="btn btn-outline btn-sm" onClick={() => handleEditService(svc)} title="Modifier">
                            <Pencil size={14} />
                          </button>
                          <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteService(svc.id)} title="Supprimer">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* === ONGLET 4 : PROMOTIONS === */}
        {tab === 'promos' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <form className="card" onSubmit={handleAddPromo}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Créer une promotion</h3>
              <div className="grid grid-4">
                <div className="form-group">
                  <label className="form-label">Code *</label>
                  <input
                    className="form-input"
                    placeholder="EX. BRAZZA20"
                    value={promoForm.code}
                    onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Remise (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="90"
                    className="form-input"
                    value={promoForm.discountPercent}
                    onChange={(e) => setPromoForm({ ...promoForm, discountPercent: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Valable jusqu’au</label>
                  <input
                    type="date"
                    className="form-input"
                    value={promoForm.validUntil}
                    onChange={(e) => setPromoForm({ ...promoForm, validUntil: e.target.value })}
                  />
                </div>
                <div className="form-group" style={{ justifyContent: 'flex-end' }}>
                  <label className="flex items-center gap-2" style={{ fontSize: '0.84rem', marginBottom: '0.5rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={promoForm.bannerVisible}
                      onChange={(e) => setPromoForm({ ...promoForm, bannerVisible: e.target.checked })}
                    />
                    Afficher en bandeau haut
                  </label>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Titre commercial *</label>
                  <input
                    className="form-input"
                    placeholder="Ex. Offre spéciale fin d’année"
                    value={promoForm.title}
                    onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <input
                    className="form-input"
                    value={promoForm.description}
                    onChange={(e) => setPromoForm({ ...promoForm, description: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-gold"><Plus size={16} /> Ajouter la promotion</button>
            </form>

            <div className="grid grid-2">
              {state.promos.map((p) => (
                <div key={p.id} className="card">
                  <div className="flex items-center justify-between mb-2">
                    <span className="badge badge-navy">{p.code} • -{p.discountPercent}%</span>
                    <span className={`badge ${p.active ? 'badge-success' : 'badge-neutral'}`}>
                      {p.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <h4 style={{ marginBottom: '0.3rem' }}>{p.title}</h4>
                  <p className="text-muted" style={{ fontSize: '0.86rem', marginBottom: '0.9rem' }}>{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => handleTogglePromo(p.id, 'active')}>
                      {p.active ? 'Désactiver' : 'Activer'}
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => handleTogglePromo(p.id, 'bannerVisible')}>
                      {p.bannerVisible ? 'Masquer du bandeau' : 'Afficher en bandeau'}
                    </button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeletePromo(p.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === ONGLET 5 : CLIENTS === */}
        {tab === 'customers' && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Téléphone</th>
                  <th>E-mail</th>
                  <th>Ville</th>
                  <th>Commandes</th>
                  <th>Total cumulé</th>
                  <th>Dernière activité</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c, idx) => (
                  <tr key={idx}>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.phone}</td>
                    <td>{c.email || '—'}</td>
                    <td>{c.city}</td>
                    <td><span className="badge badge-info">{c.orderCount}</span></td>
                    <td><strong>{formatFCFA(c.totalSpent)}</strong></td>
                    <td>{formatDate(c.lastOrderAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* === ONGLET 6 : SUPPORT === */}
        {tab === 'support' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {state.tickets.length === 0 ? (
              <div className="card">Aucune demande d’assistance pour le moment.</div>
            ) : (
              state.tickets.map((t) => (
                <div key={t.id} className="card">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <strong>{t.id}</strong>
                      <span className={`badge ${t.status === 'ouvert' ? 'badge-warning' : 'badge-success'}`}>
                        {t.status === 'ouvert' ? 'Ouvert' : 'Résolu'}
                      </span>
                      <span className="text-muted" style={{ fontSize: '0.8rem' }}>{formatDate(t.createdAt)}</span>
                    </div>
                    <div className="flex gap-2">
                      {t.phone && (
                        <a
                          href={buildWhatsAppUrl(t.phone, `Bonjour ${t.name}, suite à votre message "${t.subject}" sur NNN PAY...`)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-whatsapp btn-sm"
                        >
                          <MessageCircle size={14} /> Répondre
                        </a>
                      )}
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => handleToggleTicket(t.id)}>
                        {t.status === 'ouvert' ? 'Marquer résolu' : 'Rouvrir'}
                      </button>
                    </div>
                  </div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{t.subject}</h4>
                  <div className="text-muted" style={{ fontSize: '0.82rem', marginBottom: '0.5rem' }}>
                    De : <strong>{t.name}</strong> {t.phone && `• ${t.phone}`} {t.email && `• ${t.email}`}
                  </div>
                  <p style={{ fontSize: '0.9rem' }}>{t.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* === ONGLET 7 : PARAMÈTRES & SAUVEGARDES === */}
        {tab === 'settings' && (
          <div className="grid grid-2" style={{ alignItems: 'start' }}>
            <form className="card" onSubmit={handleSaveSettings}>
              <h3 style={{ fontSize: '1.18rem', marginBottom: '1rem' }}>Informations de l’entreprise</h3>
              <div className="form-group">
                <label className="form-label">Nom de l’entreprise</label>
                <input className="form-input" value={settingsForm.companyName} onChange={(e) => setSettingsForm({ ...settingsForm, companyName: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Slogan</label>
                <input className="form-input" value={settingsForm.slogan} onChange={(e) => setSettingsForm({ ...settingsForm, slogan: e.target.value })} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Téléphone pro</label>
                  <input className="form-input" value={settingsForm.phone} onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">WhatsApp (format 242...)</label>
                  <input className="form-input" value={settingsForm.whatsapp} onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">E-mail professionnel</label>
                <input className="form-input" value={settingsForm.email} onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Horaires du service client</label>
                <input className="form-input" value={settingsForm.hours} onChange={(e) => setSettingsForm({ ...settingsForm, hours: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Statut juridique affiché</label>
                <input className="form-input" value={settingsForm.legalStatus} onChange={(e) => setSettingsForm({ ...settingsForm, legalStatus: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">ID Mesure d’audience (ex. G-XXXXXXX)</label>
                <input className="form-input" placeholder="Optionnel" value={settingsForm.analyticsId} onChange={(e) => setSettingsForm({ ...settingsForm, analyticsId: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-gold w-full">Enregistrer les paramètres</button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <form className="card" onSubmit={handleChangePassword}>
                <h3 style={{ fontSize: '1.18rem', marginBottom: '0.85rem' }}>Sécurité &amp; mot de passe</h3>
                <div className="form-group">
                  <label className="form-label">Nouveau mot de passe administrateur</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="Minimum 6 caractères"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-navy w-full">Mettre à jour le mot de passe</button>
              </form>

              <div className="card">
                <h3 style={{ fontSize: '1.18rem', marginBottom: '0.5rem' }}>Sauvegardes &amp; maintenance</h3>
                <p className="text-muted mb-3" style={{ fontSize: '0.86rem' }}>
                  Exportez régulièrement vos services, tarifs, commandes et demandes d’assistance au format JSON.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className="btn btn-navy btn-sm" onClick={() => exportStateAsJson(state)}>
                    <Download size={15} /> Exporter JSON
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => fileInputRef.current?.click()}>
                    <Upload size={15} /> Importer JSON
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    style={{ display: 'none' }}
                    onChange={handleImportJson}
                  />
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      if (window.confirm('Réinitialiser toutes les données aux valeurs de démonstration initiales ?')) {
                        onResetState();
                      }
                    }}
                  >
                    <RotateCcw size={15} /> Réinitialiser démo
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
