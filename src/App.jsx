import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WhatsAppButton from './components/WhatsAppButton';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import PaymentsPage from './pages/PaymentsPage';
import StreamingPage from './pages/StreamingPage';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import TrackOrderPage from './pages/TrackOrderPage';
import AdminPage from './pages/AdminPage';
import {
  isAdminAuthenticated,
  loadState,
  resetState,
  saveState,
  setAdminAuthenticated,
} from './lib/store';
import { generateId } from './lib/format';

const VALID_PAGES = new Set([
  'accueil',
  'paiements',
  'streaming',
  'services',
  'tarifs',
  'a-propos',
  'contact',
  'suivi',
  'admin',
  'legal-confidentialite',
  'legal-cgv',
  'legal-remboursement',
  'legal-donnees',
]);

function readInitialPage() {
  const hash = window.location.hash.replace(/^#/, '');
  return VALID_PAGES.has(hash) ? hash : 'accueil';
}

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [currentPage, setCurrentPage] = useState(() => readInitialPage());
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminAuth, setAdminAuth] = useState(() => isAdminAuthenticated());
  const [toasts, setToasts] = useState([]);

  // Persistance automatique
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Synchronisation hash navigateur (bouton Retour)
  useEffect(() => {
    const onHashChange = () => setCurrentPage(readInitialPage());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const notify = useCallback((message, type = 'info') => {
    const id = generateId('T');
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const navigate = useCallback((page) => {
    const target = VALID_PAGES.has(page) ? page : 'accueil';
    setCurrentPage(target);
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Compteur interne léger de fréquentation
    const viewKey = target === 'a-propos' ? 'apropos' : target;
    if (['accueil', 'paiements', 'streaming', 'services', 'tarifs', 'apropos', 'contact'].includes(viewKey)) {
      setState((prev) => ({
        ...prev,
        pageViews: {
          ...prev.pageViews,
          [viewKey]: Number(prev.pageViews?.[viewKey] || 0) + 1,
        },
      }));
    }
  }, []);

  const handleAddToCart = useCallback(
    (service) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.id === service.id);
        if (existing) {
          return prev.map((i) => (i.id === service.id ? { ...i, quantity: i.quantity + 1 } : i));
        }
        return [
          ...prev,
          {
            id: service.id,
            name: service.name,
            price: service.price,
            duration: service.duration,
            quantity: 1,
          },
        ];
      });
      notify(`« ${service.name} » ajouté au panier.`, 'success');
      setCartOpen(true);
    },
    [notify]
  );

  const handleUpdateQty = useCallback((id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== id));
      return;
    }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
  }, []);

  const handleRemoveItem = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const handleSubmitOrder = useCallback(
    (orderPayload) => {
      const order = {
        id: generateId('NNN'),
        createdAt: new Date().toISOString(),
        status: 'en_attente',
        paymentConfirmed: false,
        ...orderPayload,
      };
      setState((prev) => ({
        ...prev,
        orders: [order, ...prev.orders],
        notifications: [
          {
            id: generateId('NOT'),
            createdAt: order.createdAt,
            type: 'order',
            message: `Nouvelle commande ${order.id} de ${order.customerName}`,
            read: false,
          },
          ...(prev.notifications || []),
        ],
      }));
      notify(`Commande ${order.id} enregistrée !`, 'success');
      return order;
    },
    [notify]
  );

  const handleSubmitTicket = useCallback(
    (ticketPayload) => {
      const ticket = {
        id: generateId('SUP'),
        createdAt: new Date().toISOString(),
        status: 'ouvert',
        ...ticketPayload,
      };
      setState((prev) => ({
        ...prev,
        tickets: [ticket, ...prev.tickets],
      }));
      notify(`Message envoyé (réf. ${ticket.id}).`, 'success');
      return ticket;
    },
    [notify]
  );

  const handleUpdateState = useCallback((updater) => {
    setState((prev) => (typeof updater === 'function' ? updater(prev) : updater));
  }, []);

  const handleResetState = useCallback(() => {
    const fresh = resetState();
    setState(fresh);
    notify('Données réinitialisées aux valeurs initiales.', 'info');
  }, [notify]);

  const handleAdminLogin = useCallback(() => {
    setAdminAuthenticated(true);
    setAdminAuth(true);
    notify('Connexion administrateur réussie.', 'success');
  }, [notify]);

  const handleAdminLogout = useCallback(() => {
    setAdminAuthenticated(false);
    setAdminAuth(false);
    notify('Vous êtes déconnecté de l’espace administrateur.', 'info');
  }, [notify]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [cart]
  );

  const activeBannerPromo = useMemo(
    () => (state.promos || []).find((p) => p.active && p.bannerVisible) || null,
    [state.promos]
  );

  const pendingOrdersCount = useMemo(
    () => (state.orders || []).filter((o) => o.status === 'en_attente' || o.status === 'paiement_a_verifier').length,
    [state.orders]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <a href="#main-content" className="skip-link">Aller au contenu principal</a>

        <Navbar
          currentPage={currentPage}
          onNavigate={navigate}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          activeBannerPromo={activeBannerPromo}
          pendingOrdersCount={pendingOrdersCount}
        />

        <main id="main-content" style={{ flex: 1 }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {currentPage === 'accueil' && (
                <HomePage
                  services={state.services}
                  promos={state.promos}
                  settings={state.settings}
                  onNavigate={navigate}
                  onAddToCart={handleAddToCart}
                />
              )}
              {currentPage === 'paiements' && (
                <PaymentsPage
                  services={state.services}
                  paymentFees={state.paymentFees}
                  settings={state.settings}
                  onAddToCart={handleAddToCart}
                  onSubmitOrder={handleSubmitOrder}
                />
              )}
              {currentPage === 'streaming' && (
                <StreamingPage services={state.services} onAddToCart={handleAddToCart} />
              )}
              {currentPage === 'services' && (
                <ServicesPage services={state.services} onAddToCart={handleAddToCart} onNavigate={navigate} />
              )}
              {currentPage === 'tarifs' && (
                <PricingPage services={state.services} promos={state.promos} onAddToCart={handleAddToCart} />
              )}
              {currentPage === 'a-propos' && (
                <AboutPage settings={state.settings} onNavigate={navigate} />
              )}
              {currentPage === 'contact' && (
                <ContactPage settings={state.settings} onSubmitTicket={handleSubmitTicket} />
              )}
              {currentPage === 'suivi' && (
                <TrackOrderPage orders={state.orders} settings={state.settings} />
              )}
              {currentPage.startsWith('legal-') && (
                <LegalPage
                  docKey={currentPage.replace('legal-', '')}
                  settings={state.settings}
                  onNavigate={navigate}
                />
              )}
              {currentPage === 'admin' && (
                <AdminPage
                  state={state}
                  isAuthenticated={adminAuth}
                  onLogin={handleAdminLogin}
                  onLogout={handleAdminLogout}
                  onUpdateState={handleUpdateState}
                  onResetState={handleResetState}
                  onNotify={notify}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer settings={state.settings} onNavigate={navigate} />

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          promos={state.promos}
          settings={state.settings}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={() => setCart([])}
          onSubmitOrder={handleSubmitOrder}
          onNavigate={navigate}
        />

        {currentPage !== 'admin' && (
          <WhatsAppButton phone={state.settings.whatsapp} companyName={state.settings.shortName} />
        )}

        <Toast toasts={toasts} />
      </div>
    </MotionConfig>
  );
}
