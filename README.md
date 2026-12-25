# NNN PAY – Next Network Nation

Site web commercial et plateforme de services numériques pour **NNN PAY** (Brazzaville, République du Congo).

> **Slogan :** Rapide • Sécurisé • Sans frontières.

---

## 1. Contenu livré (Phase 1 MVP + aperçu Phase 2)

- **Identité visuelle complète** : bleu marine (`#0A1628`), or prestige (`#D4AF37`), blanc (`#FFFFFF`), logo SVG exclusif `NNN PAY` et visuel hero abstrait.
- **Rubriques publiques** :
  - `Accueil` : logo, slogan, présentation, accès rapide, services populaires, promotions, contact et bouton *Commander maintenant*.
  - `Paiements & transferts` : présentation des partenaires agréés (MTN Mobile Money, Airtel Money, Visa/Mastercard), grille et simulateur de frais indicatifs en FCFA, demande de transaction.
  - `Streaming & divertissement` : Netflix, Prime Video, Disney+, Spotify, YouTube Premium, CANAL+, StarTimes avec badges de disponibilité conformes.
  - `Services numériques` : création de comptes autorisée, assistance informatique, services digitaux et offres Pro/PME.
  - `Nos tarifs` : catalogue complet en FCFA, recherche, filtre par catégorie, vue cartes/tableau, bouton de commande.
  - `À propos` : vision, mission, valeurs, engagements, fiche d’identité et feuille de route en 3 phases.
  - `Contact & assistance` : téléphone (`06 71 70 262`), WhatsApp Business, e-mail configurable, horaires, formulaire connecté au tableau de bord Admin, FAQ.
  - `Suivi de commande` (aperçu Phase 2) : recherche par référence `NNN-XXXX`.
  - **Pages de conformité** : Politique de confidentialité, CGV, Politique de remboursement, Gestion des données personnelles.
- **Fonctionnalités commerciales** :
  - Panier latéral avec calcul automatique du total en FCFA et gestion des codes promotionnels (`BIENVENUE10`, `NNNPAY5`).
  - Confirmation de commande avec référence unique et pré-remplissage du message WhatsApp Business.
  - Bouton flottant WhatsApp Business.
- **Espace Administrateur** (`#admin`) :
  - Authentification par mot de passe haché (SHA-256). **Mot de passe initial de démonstration : `NNNPAY2026`** (à changer immédiatement dans *Paramètres*).
  - Tableau de bord statistiques (CA confirmé, pipeline, commandes par statut, fréquentation par rubrique).
  - Gestion des services et modification directe des prix en FCFA sans intervention du développeur.
  - Gestion des promotions et du bandeau promotionnel.
  - Gestion des commandes, confirmation des paiements, mise à jour des statuts et relance WhatsApp en 1 clic.
  - Vue agrégée des clients et gestion des demandes d’assistance.
  - Export / import de sauvegarde au format JSON et réinitialisation des données de démo.

---

## 2. Démarrage local

Prérequis : **Node.js 18+**

```bash
npm install
npm run dev
```

Build de production (dossier `dist/`) :

```bash
npm run build
npm run preview
```

---

## 3. Déploiement économique recommandé (HTTPS inclus)

L’application est une SPA statique ultra-légère (`dist/`). Elle peut être déployée **gratuitement** avec certificat **SSL/HTTPS automatique** sur :

- **Cloudflare Pages** (recommandé)
- **Netlify**
- **Vercel**

Il suffit ensuite de raccorder votre nom de domaine (ex. `nnnpay.cg` ou `nnnpay.com`).

---

## 4. Structure du projet

```text
├── index.html                  # SEO, Open Graph, Schema.org, Google Fonts
├── public/
│   ├── hero-network.jpg        # Visuel hero bleu marine & or
│   ├── robots.txt
│   └── sitemap.xml
├── docs/
│   └── DEVIS_ET_ARCHITECTURE.md # Devis détaillé adapté au capital de 100 000 FCFA
└── src/
    ├── data/seedData.js        # Catalogue initial, promos, frais, textes légaux
    ├── lib/format.js           # FCFA, dates, WhatsApp, SHA-256
    ├── lib/store.js            # Persistance localStorage + export/import JSON
    ├── styles/theme.css        # Design system complet & responsive
    ├── components/             # Logo, Navbar, Footer, CartDrawer, ServiceCard, Toast, WhatsApp
    └── pages/                  # Toutes les pages publiques + Legal + Suivi + Admin
```

---

## 5. Sécurité & migration Phase 2

- **Aucune donnée bancaire sensible** (carte, CVV, code PIN Mobile Money) n’est collectée ni stockée sur le site.
- **Note importante (Phase 1 MVP)** : les données modifiées dans l’Admin sont stockées localement dans le navigateur (`localStorage`) pour fonctionner sans serveur payant. Pour synchroniser les commandes entre plusieurs téléphones/ordinateurs en production, il est recommandé de connecter la couche `src/lib/store.js` à **Supabase** (offre gratuite généreuse) ou **Firebase** lors de la Phase 2.
- Pensez à faire relire les modèles juridiques (`LegalPage`) par un conseil local à Brazzaville avant le lancement commercial définitif.
