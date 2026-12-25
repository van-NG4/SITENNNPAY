# Devis détaillé & Architecture évolutive — NNN PAY

**Projet :** NNN PAY – Next Network Nation (Brazzaville, République du Congo)  
**Contrainte budgétaire initiale :** Capital de départ prévu de **100 000 FCFA**

Conformément au cahier des charges, aucun développement coûteux d’automatisation de paiement n’est engagé avant l’obtention des accords fournisseurs et des contrats prestataires agréés.

---

## 1. Répartition budgétaire recommandée — Phase 1 (MVP)

| Poste | Détail | Estimation (FCFA) | Remarques |
| --- | --- | ---: | --- |
| **1. Conception graphique** | Logo SVG `NNN PAY`, charte bleu marine/or/blanc, visuel hero sur mesure | 0 – 20 000 | **Déjà inclus dans cette livraison** |
| **2. Développement (Phase 1)** | Site responsive complet, catalogue, tarifs modifiables, panier, WhatsApp, espace Admin, pages légales, SEO | 0 – 50 000 | **Déjà construit dans ce dépôt** |
| **3. Nom de domaine** | Domaine `.com` / `.net` / `.org` (1 an) *(ou `.cg` selon tarif NIC local)* | 8 000 – 15 000 / an | Renouvellement annuel |
| **4. Hébergement & SSL** | Cloudflare Pages / Netlify / Vercel (SSL HTTPS inclus) | 0 FCFA / mois | Offre gratuite largement suffisante au lancement |
| **5. Adresse e-mail pro** | Boîte e-mail pro (ex. Zoho Mail Free ou redirection domaine) | 0 – 6 000 / an | Ex. `contact@nnnpay.com` |
| **6. Maintenance initiale** | Sauvegardes JSON mensuelles + mises à jour légères | 0 – 15 000 / mois | Optionnel, gérable en autonomie via l’Admin |
| **7. Intégration paiements** | MTN MoMo, Airtel Money, Visa/Mastercard via prestataires agréés | **0 FCFA en Phase 1** | Décalé en Phase 2 après signature des contrats |
| **8. Réserve légale / marketing** | Formalités administratives, visuels réseaux sociaux, lancement WhatsApp | 60 000 – 75 000 | Permet de préserver la trésorerie sur les 100 000 FCFA |

> **Recommandation clé :** En déployant directement ce livrable sur un hébergement statique gratuit avec HTTPS, les coûts fixes de lancement restent **sous la barre des 20 000 FCFA / an** (nom de domaine + e-mail pro), préservant ainsi la majorité du capital initial pour l’enregistrement officiel et l’acquisition client.

---

## 2. Évolutions futures (hors budget initial — sur validation)

### Phase 2 — Version commerciale (estimation indicative)
- Base de données cloud & authentification serveur (Supabase / PostgreSQL) : **40 000 – 120 000 FCFA** (selon périmètre)
- Comptes clients dédiés (connexion, historique complet, factures PDF)
- Intégration des API / liens de paiement de prestataires agréés (coûts de setup & commissions selon contrat opérateur/agrégateur)
- Notifications automatiques e-mail / WhatsApp Business API

### Phase 3 — Version avancée
- Connexion aux API officielles des fournisseurs de streaming et services digitaux autorisés
- Activations automatisées après confirmation webhook du prestataire de paiement
- Programme de fidélité & tableaux de bord analytiques avancés
- Support multi-devises / international

---

## 3. Checklist avant mise en ligne officielle

- [ ] Changer le mot de passe administrateur initial (`NNNPAY2026`) dans *Admin > Paramètres*.
- [ ] Créer et renseigner l’adresse e-mail professionnelle définitive.
- [ ] Mettre à jour les liens réseaux sociaux officiels (Facebook, Instagram, LinkedIn, TikTok).
- [ ] Vérifier le statut de disponibilité de chaque plateforme de streaming avant de passer son badge en `Disponible`.
- [ ] Supprimer les 3 commandes d’exemple (`NNN-DEMO01/02/03`) et le ticket d’exemple avant l’ouverture publique.
- [ ] Faire relire les 4 documents légaux (Confidentialité, CGV, Remboursement, Données personnelles).
- [ ] Réserver le nom de domaine et activer le certificat HTTPS sur l’hébergeur.
- [ ] Effectuer une première sauvegarde JSON depuis l’espace Administrateur.
