/**
 * Données initiales de NNN PAY – Next Network Nation
 * Toutes les offres, prix, promotions et coordonnées sont modifiables depuis l'espace Administrateur.
 */

export const DEFAULT_SETTINGS = {
  companyName: 'NNN PAY – Next Network Nation',
  shortName: 'NNN PAY',
  slogan: 'Rapide • Sécurisé • Sans frontières.',
  location: 'Brazzaville, République du Congo',
  legalStatus: 'Formalités d’enregistrement en cours',
  capital: '100 000 FCFA',
  phone: '06 71 70 262',
  whatsapp: '242067170262',
  email: 'À créer et à confirmer',
  hours: 'Lun – Sam : 08h00 – 20h00 | Dim : 10h00 – 16h00 (WAT)',
  analyticsId: '',
  socials: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
    tiktok: 'https://tiktok.com/',
  },
  // Empreinte SHA-256 du mot de passe administrateur initial ("NNNPAY2026")
  // Modifiable à tout moment dans Paramètres > Sécurité
  adminPasswordHash: 'ae26377e39a5ae4d15b22ab5dc5d321b9f0d071074fc137866f578c54f97f08b',
  adminPasswordPlainHint: 'NNNPAY2026',
  adminEmailHint: 'admin@nnnpay.cg (à configurer)',
};

export const DEFAULT_SERVICES = [
  // === 4.2 Paiements & Transferts ===
  {
    id: 'pay-mtn',
    category: 'paiement',
    name: 'Accompagnement MTN Mobile Money',
    provider: 'MTN Mobile Money (partenaire agréé)',
    price: 500,
    oldPrice: null,
    duration: 'Par demande traitée',
    availability: 'sur_confirmation',
    featured: true,
    accent: '#FFCC00',
    description:
      'Assistance pour vos opérations de paiement ou de recharge via le réseau MTN Mobile Money, exécutées exclusivement par les interfaces partenaires agréées.',
    conditions: 'Frais opérateur en sus selon le barème officiel en vigueur. Aucune donnée confidentielle conservée.',
    features: [
      'Traitement assisté à Brazzaville',
      'Barème des frais communiqué avant validation',
      'Reçu et référence de suivi',
    ],
  },
  {
    id: 'pay-airtel',
    category: 'paiement',
    name: 'Accompagnement Airtel Money',
    provider: 'Airtel Money (partenaire agréé)',
    price: 500,
    oldPrice: null,
    duration: 'Par demande traitée',
    availability: 'sur_confirmation',
    featured: false,
    accent: '#E40000',
    description:
      'Facilitation de vos paiements et recharges Airtel Money dans un cadre conforme et sécurisé via nos prestataires autorisés.',
    conditions: 'Vérification préalable du bénéficiaire et du montant total avant exécution.',
    features: [
      'Validation claire du montant total en FCFA',
      'Confirmation par WhatsApp Business',
      'Historique et traçabilité',
    ],
  },
  {
    id: 'pay-card',
    category: 'paiement',
    name: 'Paiement par carte Visa / Mastercard',
    provider: 'Passerelle agréée (PCI-DSS)',
    price: 1500,
    oldPrice: null,
    duration: 'Frais de dossier indicatifs',
    availability: 'bientot',
    featured: false,
    accent: '#1A1F71',
    description:
      'Paiement en ligne sécurisé par redirection directe vers une passerelle bancaire agréée Visa et Mastercard. Aucune donnée de carte n’est stockée sur NNN PAY.',
    conditions: 'Activation en Phase 2 après signature des contrats prestataires agréés.',
    features: [
      'Redirection chiffrée HTTPS vers le prestataire',
      'Zéro stockage de numéro de carte',
      'Compatible paiements locaux et internationaux',
    ],
  },

  // === 4.3 Streaming & Divertissement ===
  {
    id: 'str-netflix',
    category: 'streaming',
    name: 'Netflix',
    provider: 'Netflix',
    price: 6500,
    oldPrice: null,
    duration: '1 mois (tarif indicatif)',
    availability: 'sur_confirmation',
    featured: true,
    accent: '#E50914',
    description:
      'Accompagnement à l’abonnement Netflix distribué légalement. Disponibilité et droits de distribution confirmés avant toute activation.',
    conditions: 'Offre activée uniquement après confirmation de disponibilité et du tarif fournisseur en FCFA.',
    features: [
      'Activation sur confirmation de disponibilité',
      'Support client francophone à Brazzaville',
      'Facture / récapitulatif de commande',
    ],
  },
  {
    id: 'str-prime',
    category: 'streaming',
    name: 'Prime Video',
    provider: 'Amazon Prime Video',
    price: 4500,
    oldPrice: null,
    duration: '1 mois (tarif indicatif)',
    availability: 'bientot',
    featured: false,
    accent: '#00A8E1',
    description:
      'Films, séries et productions originales Prime Video. Mise en ligne commerciale soumise à validation des droits et canaux de distribution.',
    conditions: 'Tarif indicatif susceptible d’ajustement avant l’ouverture officielle.',
    features: [
      'Qualité HD / UHD selon la formule',
      'Assistance à la prise en main',
      'Notification dès activation disponible',
    ],
  },
  {
    id: 'str-disney',
    category: 'streaming',
    name: 'Disney+',
    provider: 'Disney+',
    price: 5500,
    oldPrice: null,
    duration: '1 mois (tarif indicatif)',
    availability: 'bientot',
    featured: false,
    accent: '#113CCF',
    description:
      'Accès au catalogue Disney, Pixar, Marvel, Star Wars et National Geographic via une distribution autorisée.',
    conditions: 'Sous réserve de disponibilité régionale et d’accord de distribution.',
    features: [
      'Idéal pour la famille',
      'Multi-écrans (mobile, tablette, TV)',
      'Accompagnement WhatsApp inclus',
    ],
  },
  {
    id: 'str-spotify',
    category: 'streaming',
    name: 'Spotify',
    provider: 'Spotify Premium',
    price: 3500,
    oldPrice: 4000,
    duration: '1 mois (tarif indicatif)',
    availability: 'sur_confirmation',
    featured: false,
    accent: '#1DB954',
    description:
      'Musique et podcasts sans publicité avec mode hors ligne. Activation soumise aux conditions de distribution légale.',
    conditions: 'Vérification de la formule éligible avant confirmation du paiement.',
    features: [
      'Écoute hors connexion',
      'Qualité audio supérieure',
      'Assistance dédiée pour l’activation',
    ],
  },
  {
    id: 'str-youtube',
    category: 'streaming',
    name: 'YouTube Premium',
    provider: 'YouTube',
    price: 4000,
    oldPrice: null,
    duration: '1 mois (tarif indicatif)',
    availability: 'bientot',
    featured: false,
    accent: '#FF0000',
    description:
      'Vidéos sans publicité, lecture en arrière-plan et YouTube Music inclus dès validation du canal de distribution autorisé.',
    conditions: 'Disponibilité à confirmer auprès du fournisseur.',
    features: [
      'Lecture en arrière-plan sur mobile',
      'Téléchargements hors ligne',
      'Accès à YouTube Music',
    ],
  },
  {
    id: 'str-canal',
    category: 'streaming',
    name: 'CANAL+ (Réabonnement)',
    provider: 'CANAL+ Congo',
    price: 10000,
    oldPrice: null,
    duration: '1 mois • Formule de base (indicatif)',
    availability: 'sur_confirmation',
    featured: true,
    accent: '#111111',
    description:
      'Demande de réabonnement ou d’assistance sur vos formules CANAL+ via distributeur agréé. Précisez votre numéro de décodeur lors de la commande.',
    conditions: 'Le montant exact varie selon le bouquet choisi (Access, Évasion, Tout Canal…).',
    features: [
      'Traitement rapide sur numéro d’abonné',
      'Tous bouquets sur demande',
      'Confirmation écrite par WhatsApp',
    ],
  },
  {
    id: 'str-startimes',
    category: 'streaming',
    name: 'StarTimes (Réabonnement)',
    provider: 'StarTimes Congo',
    price: 5000,
    oldPrice: null,
    duration: '1 mois • Formule standard (indicatif)',
    availability: 'sur_confirmation',
    featured: false,
    accent: '#F58220',
    description:
      'Réabonnement et renouvellement de vos bouquets TV StarTimes (DTT/DTH) via les circuits officiels agréés.',
    conditions: 'Montant ajusté selon le bouquet et la durée sélectionnés.',
    features: [
      'Support sur numéro de carte décodeur',
      'Suivi de la demande en direct',
      'Service client local à Brazzaville',
    ],
  },

  // === 4.4 Services Numériques ===
  {
    id: 'num-account',
    category: 'numerique',
    name: 'Création de comptes & accompagnement',
    provider: 'NNN PAY Digital',
    price: 5000,
    oldPrice: null,
    duration: 'Prestation ponctuelle',
    availability: 'disponible',
    featured: false,
    accent: '#0F2042',
    description:
      'Accompagnement personnalisé pour créer, sécuriser (double authentification) et paramétrer vos comptes professionnels ou personnels autorisés.',
    conditions: 'Respect strict des conditions d’utilisation de chaque plateforme.',
    features: [
      'Création d’adresse e-mail & profil pro',
      'Activation de la sécurité 2FA',
      'Remise complète des accès au client',
    ],
  },
  {
    id: 'num-support',
    category: 'numerique',
    name: 'Assistance informatique express',
    provider: 'NNN PAY Support IT',
    price: 10000,
    oldPrice: null,
    duration: 'Session de 1 heure (à distance ou Brazzaville)',
    availability: 'disponible',
    featured: true,
    accent: '#0F2042',
    description:
      'Diagnostic et dépannage logiciel, optimisation de smartphone ou ordinateur, sauvegarde de données et conseils cybersécurité.',
    conditions: 'Intervention sur rendez-vous à Brazzaville ou assistance à distance.',
    features: [
      'Audit rapide de votre appareil',
      'Installation d’outils bureautiques légaux',
      'Conseils de protection des données',
    ],
  },
  {
    id: 'num-digital',
    category: 'numerique',
    name: 'Services digitaux sur mesure',
    provider: 'NNN PAY Studio',
    price: 15000,
    oldPrice: 20000,
    duration: 'Par prestation (à partir de)',
    availability: 'disponible',
    featured: false,
    accent: '#D4AF37',
    description:
      'Conception de visuels commerciaux, flyers digitaux, mise en page de documents professionnels et configuration de WhatsApp Business.',
    conditions: 'Un devis définitif est confirmé avant démarrage selon le périmètre.',
    features: [
      'Visuels adaptés aux réseaux sociaux',
      'Configuration WhatsApp Business & catalogue',
      'Livraison au format prêt à publier',
    ],
  },
  {
    id: 'num-pro',
    category: 'numerique',
    name: 'Solutions numériques Pro & PME',
    provider: 'NNN PAY Entreprise',
    price: 35000,
    oldPrice: null,
    duration: 'Forfait de lancement',
    availability: 'disponible',
    featured: true,
    accent: '#D4AF37',
    description:
      'Accompagnement complet pour digitaliser votre activité à Brazzaville : présence en ligne, formulaires clients, identité visuelle et formation de base.',
    conditions: 'Hébergement et nom de domaine facturés séparément selon le besoin.',
    features: [
      'Audit digital et feuille de route',
      'Page web de présentation responsive',
      'Formation d’une heure à la gestion',
    ],
  },
];

export const DEFAULT_PROMOS = [
  {
    id: 'promo-1',
    code: 'BIENVENUE10',
    title: 'Offre de lancement : -10% sur les services numériques',
    description:
      'Profitez de 10 % de réduction immédiate sur votre première commande de services numériques avec le code BIENVENUE10.',
    discountPercent: 10,
    active: true,
    validUntil: '2027-03-31',
    bannerVisible: true,
  },
  {
    id: 'promo-2',
    code: 'NNNPAY5',
    title: 'Avantage fidélité : -5% sur tout le panier',
    description:
      'Valable à partir de 10 000 FCFA de commande pour découvrir l’ensemble de la plateforme NNN PAY.',
    discountPercent: 5,
    active: true,
    validUntil: '2027-06-30',
    bannerVisible: false,
  },
];

export const DEFAULT_PAYMENT_FEES = [
  {
    id: 'fee-mtn',
    provider: 'MTN Mobile Money',
    type: 'Transfert / Recharge assistée',
    ratePercent: 1.5,
    fixedFee: 250,
    minAmount: 1000,
    maxAmount: 500000,
    delay: '5 à 20 min',
    status: 'Partenaire agréé — sur confirmation',
    color: '#FFCC00',
  },
  {
    id: 'fee-airtel',
    provider: 'Airtel Money',
    type: 'Transfert / Recharge assistée',
    ratePercent: 1.5,
    fixedFee: 250,
    minAmount: 1000,
    maxAmount: 500000,
    delay: '5 à 20 min',
    status: 'Partenaire agréé — sur confirmation',
    color: '#E40000',
  },
  {
    id: 'fee-card',
    provider: 'Visa / Mastercard',
    type: 'Paiement en ligne (Phase 2)',
    ratePercent: 3.0,
    fixedFee: 500,
    minAmount: 2000,
    maxAmount: 1000000,
    delay: 'Instantané (selon passerelle)',
    status: 'Bientôt disponible (contrat requis)',
    color: '#1A1F71',
  },
];

export const DEFAULT_ORDERS = [
  {
    id: 'NNN-DEMO01',
    createdAt: '2026-12-20T10:15:00.000Z',
    customerName: 'Christ Mboungou (Exemple)',
    customerPhone: '06 50 00 112',
    customerEmail: 'exemple.client@nnnpay.cg',
    city: 'Brazzaville',
    paymentMethod: 'MTN Mobile Money',
    promoCode: 'BIENVENUE10',
    discountAmount: 1000,
    subtotal: 10000,
    total: 9000,
    status: 'livree',
    paymentConfirmed: true,
    notes: 'Session d’assistance informatique pour PME.',
    items: [
      { id: 'num-support', name: 'Assistance informatique express', price: 10000, quantity: 1 },
    ],
  },
  {
    id: 'NNN-DEMO02',
    createdAt: '2026-12-22T14:40:00.000Z',
    customerName: 'Grâce Loemba (Exemple)',
    customerPhone: '05 40 00 228',
    customerEmail: '',
    city: 'Brazzaville',
    paymentMethod: 'Airtel Money',
    promoCode: '',
    discountAmount: 0,
    subtotal: 10000,
    total: 10000,
    status: 'paiement_a_verifier',
    paymentConfirmed: false,
    notes: 'Demande de réabonnement CANAL+ (numéro décodeur transmis par WhatsApp).',
    items: [
      { id: 'str-canal', name: 'CANAL+ (Réabonnement)', price: 10000, quantity: 1 },
    ],
  },
  {
    id: 'NNN-DEMO03',
    createdAt: '2026-12-24T09:10:00.000Z',
    customerName: 'Jérémie Okemba (Exemple)',
    customerPhone: '06 88 00 341',
    customerEmail: 'jeremie.exemple@mail.cg',
    city: 'Pointe-Noire',
    paymentMethod: 'MTN Mobile Money',
    promoCode: 'NNNPAY5',
    discountAmount: 750,
    subtotal: 15000,
    total: 14250,
    status: 'en_attente',
    paymentConfirmed: false,
    notes: 'Création de visuels commerciaux pour lancement boutique.',
    items: [
      { id: 'num-digital', name: 'Services digitaux sur mesure', price: 15000, quantity: 1 },
    ],
  },
];

export const DEFAULT_TICKETS = [
  {
    id: 'SUP-DEMO01',
    createdAt: '2026-12-23T11:30:00.000Z',
    name: 'Mireille Nzaba (Exemple)',
    phone: '06 11 22 334',
    email: '',
    subject: 'Disponibilité abonnement streaming',
    message: 'Bonjour, je souhaite connaître les délais de confirmation pour l’offre Spotify et Netflix.',
    status: 'ouvert',
  },
];

export const LEGAL_DOCUMENTS = {
  confidentialite: {
    title: 'Politique de confidentialité',
    updatedAt: 'Décembre 2026',
    sections: [
      {
        heading: '1. Responsable du traitement',
        body: 'Le présent site est édité par NNN PAY – Next Network Nation, projet d’entreprise numérique basé à Brazzaville, République du Congo (formalités d’enregistrement en cours). Téléphone professionnel : 06 71 70 262.',
      },
      {
        heading: '2. Données collectées',
        body: 'Dans le cadre des commandes et demandes d’assistance, nous collectons uniquement les informations strictement nécessaires : nom ou prénom, numéro de téléphone / WhatsApp, adresse e-mail (facultative), ville et détail de la demande.',
      },
      {
        heading: '3. Données bancaires et moyens de paiement',
        body: 'Aucune donnée bancaire sensible (numéro de carte bancaire, code CVV, code PIN Mobile Money) n’est collectée ni stockée directement sur le site NNN PAY. Tout paiement réglementé est réalisé exclusivement par des prestataires partenaires agréés.',
      },
      {
        heading: '4. Finalités et conservation',
        body: 'Les données sont utilisées pour traiter vos commandes, assurer la traçabilité commerciale, répondre à vos demandes d’assistance et améliorer nos services. Elles ne sont jamais vendues à des tiers.',
      },
      {
        heading: '5. Vos droits',
        body: 'Vous pouvez demander l’accès, la rectification ou la suppression de vos informations en contactant NNN PAY au 06 71 70 262 ou via WhatsApp Business.',
      },
    ],
  },
  cgv: {
    title: 'Conditions Générales de Vente (CGV)',
    updatedAt: 'Décembre 2026',
    sections: [
      {
        heading: '1. Objet',
        body: 'Les présentes Conditions Générales de Vente régissent les services numériques, prestations d’accompagnement et offres commercialisées par NNN PAY – Next Network Nation depuis Brazzaville (République du Congo).',
      },
      {
        heading: '2. Offres et disponibilité',
        body: 'Les prix sont affichés en francs CFA (FCFA). Les offres de streaming et de paiement dépendent de la disponibilité effective et des accords de distribution légaux avec les prestataires agréés. Elles ne sont activées qu’après confirmation.',
      },
      {
        heading: '3. Commandes et validation',
        body: 'Toute commande enregistrée sur la plateforme fait l’objet d’une confirmation par notre service commercial (WhatsApp Business ou téléphone) précisant le montant total exact et les frais éventuels applicables avant tout paiement.',
      },
      {
        heading: '4. Paiements réglementés',
        body: 'Les opérations de paiement (MTN Mobile Money, Airtel Money, Visa, Mastercard ou autres) sont opérées par des prestataires partenaires agréés dans le respect de la réglementation applicable au Congo-Brazzaville.',
      },
      {
        heading: '5. Responsabilité et conformité',
        body: 'NNN PAY s’engage à fournir des prestations licites, transparentes et traçables. Le client s’engage à fournir des informations exactes et à respecter les conditions d’utilisation des plateformes tierces.',
      },
    ],
  },
  remboursement: {
    title: 'Politique de remboursement',
    updatedAt: 'Décembre 2026',
    sections: [
      {
        heading: '1. Principe général',
        body: 'Avant exécution d’une prestation ou activation d’un abonnement, le client peut annuler sa demande sans frais. Une fois la prestation intégralement exécutée ou le code/abonnement activé, le remboursement ne peut intervenir qu’en cas de non-conformité avérée imputable à NNN PAY.',
      },
      {
        heading: '2. Cas d’éligibilité',
        body: 'Un remboursement ou avoir est étudié si un paiement confirmé n’a pas abouti à la livraison du service promis dans le délai annoncé, ou si l’offre devient indisponible après confirmation.',
      },
      {
        heading: '3. Procédure de demande',
        body: 'Pour toute réclamation, transmettez votre référence de commande (ex. NNN-XXXX) via WhatsApp Business ou au 06 71 70 262. Une réponse motivée est apportée sous 48 heures ouvrées.',
      },
      {
        heading: '4. Frais de transaction tiers',
        body: 'Les frais prélevés directement par les opérateurs Mobile Money ou les banques restent soumis aux politiques propres à ces prestataires agréés.',
      },
    ],
  },
  donnees: {
    title: 'Gestion des données personnelles',
    updatedAt: 'Décembre 2026',
    sections: [
      {
        heading: '1. Sécurité et protection des accès',
        body: 'L’espace d’administration est protégé par authentification et le site est conçu pour être servi intégralement en HTTPS. Les sauvegardes sont effectuées régulièrement afin de garantir l’intégrité des commandes.',
      },
      {
        heading: '2. Traçabilité des commandes',
        body: 'Chaque commande et demande d’assistance reçoit un identifiant unique facilitant le suivi client et la vérification comptable.',
      },
      {
        heading: '3. Stockage local de la version MVP',
        body: 'Dans cette version de lancement (Phase 1 MVP), la persistance de démonstration repose sur le stockage local sécurisé du navigateur (avec export/import de sauvegarde JSON côté administrateur), prêt à migrer vers un serveur hébergé chiffré en Phase 2.',
      },
      {
        heading: '4. Cookies et mesure d’audience',
        body: 'Le site privilégie une mesure d’audience respectueuse de la vie privée et ne déploie aucun traceur publicitaire intrusif sans consentement.',
      },
    ],
  },
};
