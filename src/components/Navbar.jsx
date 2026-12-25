import React, { useState } from 'react';
import { Menu, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import Logo from './Logo';

const NAV_ITEMS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'paiements', label: 'Paiements' },
  { id: 'streaming', label: 'Streaming' },
  { id: 'services', label: 'Services' },
  { id: 'tarifs', label: 'Tarifs' },
  { id: 'a-propos', label: 'À propos' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  currentPage,
  onNavigate,
  cartCount,
  onOpenCart,
  activeBannerPromo,
  pendingOrdersCount,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      {activeBannerPromo && currentPage !== 'admin' && (
        <div className="promo-ribbon">
          <span>
            {activeBannerPromo.title} — Code : <strong>{activeBannerPromo.code}</strong>
          </span>
          <button type="button" onClick={() => handleNav('tarifs')}>
            En profiter
          </button>
        </div>
      )}

      <header className="navbar">
        <div className="container navbar-inner">
          <button
            type="button"
            onClick={() => handleNav('accueil')}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            aria-label="Retour à l'accueil NNN PAY"
          >
            <Logo variant="light" size={38} />
          </button>

          <nav className="nav-links" aria-label="Navigation principale">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
                onClick={() => handleNav(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="cart-btn"
              onClick={onOpenCart}
              aria-label={`Ouvrir le panier (${cartCount} article${cartCount > 1 ? 's' : ''})`}
            >
              <ShoppingBag size={17} color="#E9C95D" />
              <span className="nav-hide-mobile">Panier</span>
              <span className="cart-count">{cartCount}</span>
            </button>

            <button
              type="button"
              className={`nav-link nav-hide-mobile ${currentPage === 'admin' ? 'active' : ''}`}
              onClick={() => handleNav('admin')}
              title="Espace Administrateur"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                border: '1px solid rgba(212,175,55,0.28)',
              }}
            >
              <ShieldCheck size={16} color="#D4AF37" />
              <span>Admin</span>
              {pendingOrdersCount > 0 && (
                <span
                  style={{
                    background: '#D4AF37',
                    color: '#060E1D',
                    borderRadius: '999px',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '0 5px',
                  }}
                >
                  {pendingOrdersCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Menu mobile">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.12)', margin: '0.5rem 0' }} />
          <button
            type="button"
            className={`nav-link ${currentPage === 'suivi' ? 'active' : ''}`}
            onClick={() => handleNav('suivi')}
          >
            Suivre une commande
          </button>
          <button
            type="button"
            className={`nav-link ${currentPage === 'admin' ? 'active' : ''}`}
            onClick={() => handleNav('admin')}
            style={{ color: '#E9C95D', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <ShieldCheck size={18} />
            Espace Administrateur
            {pendingOrdersCount > 0 ? ` (${pendingOrdersCount})` : ''}
          </button>
          <div style={{ marginTop: '1rem' }}>
            <button
              type="button"
              className="btn btn-gold w-full"
              onClick={() => handleNav('tarifs')}
            >
              Commander maintenant
            </button>
          </div>
        </div>
      )}
    </>
  );
}
