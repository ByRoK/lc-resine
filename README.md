# L&C Résine - Site Web Professionnel

## 🎯 Aperçu du Projet

Site web moderne et multi-pages pour **L&C Résine**, spécialisée dans l'application de revêtements de sol en résine. Le site propose **deux parcours distincts** avec des contenus adaptés à chaque type de client :
- **Parcours Professionnels** : Solutions industrielles haute performance
- **Parcours Particuliers** : Revêtements décoratifs pour la maison

## 🌐 URLs

### Développement (Sandbox)
- **URL publique** : https://3000-ilq0pdknajhf66lmd8uqg-b32ec7bb.sandbox.novita.ai

### Production (À déployer)
- **À venir** : Cloudflare Pages

## 🎨 Identité Visuelle

### Palette de couleurs
- **Bleu marine** : `#1a2847` (couleur principale)
- **Dégradé signature** : Bleu → Cyan → Vert → Violet → Rose
  - Bleu : `#2563eb`
  - Cyan : `#06b6d4`
  - Vert : `#10b981`
  - Violet : `#8b5cf6`
  - Rose : `#ec4899`

### Style
- Moderne, épuré, industriel
- Courbes et dégradés rappelant la vague du logo
- Police sans-serif lisible
- Animations et transitions fluides

## 📋 Structure du Site

### Page d'Accueil (Split Page)
- `/` - Choix du parcours (Professionnels ou Particuliers)

### Parcours Professionnels (5 pages)
1. `/professionnels` - Accueil Professionnels
2. `/professionnels/prestations` - Prestations Industrielles (8 services)
3. `/professionnels/realisations` - Portfolio technique
4. `/professionnels/process` - Process & Normes
5. `/professionnels/contact` - Formulaire de contact professionnel

#### Prestations Professionnelles
- Revêtement résine époxy
- Revêtement résine polyuréthane
- Systèmes antidérapants
- Revêtements conducteurs / ESD
- Réparations, ragréages, reprofilages
- Marquages au sol industriels
- Solutions hygiéniques (HACCP)
- Traitement anti-poussières / anti-acides

### Parcours Particuliers (6 pages)
1. `/particuliers` - Accueil Particuliers
2. `/particuliers/revetements` - Revêtements Décoratifs (6 types)
3. `/particuliers/moquette-pierre` - Moquette de Pierre
4. `/particuliers/realisations` - Galerie photos avec témoignages
5. `/particuliers/entretien` - Conseils d'entretien
6. `/particuliers/contact` - Formulaire de contact simplifié

#### Revêtements Particuliers
- Résine intérieure décorative
- Résine extérieure
- Effet quartz / béton ciré
- Résine sur escaliers
- Bordures décoratives
- Transformations Avant/Après

### Pages Légales
- `/mentions-legales` - Mentions Légales
- `/cgv` - Conditions Générales de Vente

## ✨ Fonctionnalités Complétées

### ✅ Structure et Navigation
- [x] Page d'accueil split avec choix de parcours
- [x] Menu de navigation dynamique selon le parcours
- [x] Header fixe avec scroll effect
- [x] Footer complet avec liens utiles
- [x] Menu mobile responsive (hamburger)

### ✅ Design et Style
- [x] Identité visuelle avec dégradés personnalisés
- [x] CSS moderne avec variables CSS
- [x] Animations fluides (fade-in, slide-up)
- [x] Cards avec hover effects
- [x] Boutons CTA stylisés
- [x] Design responsive (mobile, tablette, desktop)

### ✅ Parcours Professionnels
- [x] 5 pages complètes avec contenu technique
- [x] 8 prestations industrielles détaillées
- [x] Portfolio avec galerie de réalisations
- [x] Section Process & Normes
- [x] Formulaire de contact professionnel

### ✅ Parcours Particuliers
- [x] 6 pages complètes avec contenu décoratif
- [x] 6 types de revêtements détaillés
- [x] Page dédiée à la moquette de pierre
- [x] Galerie de réalisations avec témoignages
- [x] Guide d'entretien complet
- [x] Formulaire de contact simplifié
- [x] **9 images AI professionnelles intégrées** (23.91 MB total)
  - 3 images sol résine intérieur
  - 2 images sol résine garage
  - 2 images moquette de pierre piscine
  - 2 images moquette de pierre terrasse

### ✅ Fonctionnalités Techniques
- [x] Formulaires de contact avec validation
- [x] Galerie photos avec overlay effects
- [x] Animations on scroll (Intersection Observer)
- [x] Menu mobile responsive
- [x] Optimisation SEO de base

## 🚀 Technologies Utilisées

### Frontend
- **HTML5** / **CSS3** : Structure et styles modernes
- **JavaScript ES6+** : Interactions dynamiques
- **Font Awesome 6** : Icônes professionnelles

### Backend
- **Hono** : Framework web léger et rapide
- **TypeScript** : Typage fort et sécurité
- **JSX** : Templating côté serveur

### Déploiement
- **Vite** : Build tool moderne
- **Wrangler** : CLI Cloudflare
- **PM2** : Process manager (développement)
- **Cloudflare Pages** : Hébergement edge

## 🛠️ Installation et Développement

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation
```bash
# Cloner le dépôt
git clone <repository-url>
cd webapp

# Installer les dépendances
npm install
```

### Développement Local
```bash
# 1. Build le projet
npm run build

# 2. Démarrer le serveur de développement avec PM2
pm2 start ecosystem.config.cjs

# 3. Vérifier le statut
pm2 status

# 4. Voir les logs (mode non-bloquant)
pm2 logs lc-resine --nostream

# 5. Redémarrer après modifications
pm2 restart lc-resine

# 6. Arrêter le serveur
pm2 stop lc-resine
pm2 delete lc-resine
```

### Accès au Site
- **Local** : http://localhost:3000
- **Sandbox** : https://3000-ilq0pdknajhf66lmd8uqg-b32ec7bb.sandbox.novita.ai

### Pages avec Images AI Intégrées
1. **Accueil Particuliers** (`/particuliers`):
   - Hero : `sol-resine-interieur-1.jpg`
   - Section "Espaces sublimés" : `sol-resine-interieur-2.jpg`
   - Section "Moquette de pierre" : `moquette-pierre-piscine-1.jpg`

2. **Moquette de Pierre** (`/particuliers/moquette-pierre`):
   - Nouvelle galerie "Nos Réalisations" avec 4 images :
     * Piscines : `moquette-pierre-piscine-1.jpg`, `moquette-pierre-piscine-2.jpg`
     * Terrasses : `moquette-pierre-terrasse-1.jpg`, `moquette-pierre-terrasse-2.jpg`

3. **Réalisations Particuliers** (`/particuliers/realisations`):
   - Galerie organisée par catégories (9 images) :
     * **Intérieurs** (3) : `sol-resine-interieur-1/2/3.jpg`
     * **Garages** (2) : `sol-resine-garage-1/2.jpg`
     * **Extérieurs** (4) : `moquette-pierre-piscine-1/2.jpg`, `moquette-pierre-terrasse-1/2.jpg`

### Scripts Disponibles
```bash
npm run dev              # Serveur Vite (développement)
npm run build            # Build de production
npm run preview          # Preview du build
npm run deploy           # Déployer sur Cloudflare Pages
npm run deploy:prod      # Déployer sur production
npm run clean-port       # Nettoyer le port 3000
npm run test             # Tester le serveur local
npm run git:status       # Statut git
npm run git:commit       # Commit git
```

## 📦 Structure des Fichiers

```
webapp/
├── src/
│   ├── index.tsx           # Routes et pages principales (5,800+ lignes)
│   └── renderer.tsx        # Layout HTML avec header/footer
├── public/
│   └── static/
│       ├── style.css       # Styles CSS principaux (2,041+ lignes)
│       ├── app.js          # JavaScript interactif
│       └── images/
│           ├── logo-lc-resine.png         # Logo officiel
│           ├── realisations/              # Photos réalisations réelles (10 images)
│           └── generated/                 # Images AI professionnelles (9 images, 23.91 MB)
│               ├── sol-resine-interieur-1.jpg  (1.83 MB)
│               ├── sol-resine-interieur-2.jpg  (1.71 MB)
│               ├── sol-resine-interieur-3.jpg  (1.62 MB)
│               ├── sol-resine-garage-1.jpg     (3.02 MB)
│               ├── sol-resine-garage-2.jpg     (2.58 MB)
│               ├── moquette-pierre-piscine-1.jpg    (4.07 MB)
│               ├── moquette-pierre-piscine-2.jpg    (3.46 MB)
│               ├── moquette-pierre-terrasse-1.jpg   (2.10 MB)
│               └── moquette-pierre-terrasse-2.jpg   (3.52 MB)
├── dist/                   # Build de production (généré)
├── ecosystem.config.cjs    # Configuration PM2
├── package.json            # Dépendances et scripts
├── vite.config.ts          # Configuration Vite
├── wrangler.jsonc          # Configuration Cloudflare
└── README.md              # Documentation
```

## 🎯 Fonctionnalités à Ajouter (Futures Améliorations)

### Phase 2
- [ ] Intégration d'un vrai formulaire de contact (avec backend)
- [ ] Galerie lightbox pour les réalisations
- [ ] Témoignages clients dynamiques
- [ ] Blog ou actualités
- [ ] Système de devis en ligne interactif

### Phase 3
- [ ] Espace client avec authentification
- [ ] Suivi de projets en ligne
- [ ] Calculateur de surface et estimation de prix
- [ ] Configurateur de couleurs et effets
- [ ] Intégration CRM

### Optimisations
- [ ] Optimisation des images (WebP, lazy loading)
- [ ] Ajout de meta tags SEO avancés
- [ ] Intégration Google Analytics
- [ ] Ajout de données structurées (Schema.org)
- [ ] Tests automatisés
- [ ] Accessibilité WCAG 2.1

## 📝 Personnalisation

### Informations à Compléter
Avant le déploiement en production, compléter les informations suivantes :

#### Contact
- [ ] Numéro de téléphone (remplacer `04 XX XX XX XX`)
- [ ] Email de contact (vérifier `contact@lc-resine.fr`)
- [ ] Adresse complète
- [ ] Zone d'intervention précise

#### Mentions Légales
- [ ] Raison sociale complète
- [ ] Forme juridique
- [ ] Capital social
- [ ] Siège social
- [ ] SIRET
- [ ] Assurances professionnelles

#### Réseaux Sociaux
- [ ] Liens Facebook
- [ ] Liens Instagram
- [ ] Liens LinkedIn

#### Contenus
- [ ] Photos de réalisations réelles
- [ ] Témoignages clients authentiques
- [ ] Logo L&C Résine haute résolution
- [ ] Certificats et labels qualité

## 🚀 Déploiement sur Cloudflare Pages

### Prérequis
1. Créer un compte Cloudflare
2. Installer wrangler CLI : `npm install -g wrangler`
3. S'authentifier : `wrangler login`

### Déploiement
```bash
# 1. Build le projet
npm run build

# 2. Créer le projet Cloudflare Pages
npx wrangler pages project create lc-resine \
  --production-branch main \
  --compatibility-date 2024-01-01

# 3. Déployer
npm run deploy:prod
```

### URL de Production
Après déploiement, votre site sera accessible à :
- `https://lc-resine.pages.dev`
- Ou votre domaine personnalisé

## 👥 Contact Développeur

Pour toute question technique ou modification du site, contactez l'équipe de développement.

## 📄 Licence

© 2025 L&C Résine - Tous droits réservés

---

**Dernière mise à jour** : 2025-11-20
**Version** : 1.1.0
**Statut** : ✅ Développement terminé - Prêt pour le déploiement

## 📸 Images AI Intégrées (v1.1.0)

### Résumé
- **Total** : 9 images professionnelles générées par IA
- **Taille** : 23.91 MB (moyenne : 2.66 MB/image)
- **Qualité** : Haute résolution, réalistes, adaptées au contexte
- **Emplacement** : `/public/static/images/generated/`

### Catégories d'Images

#### Sol Résine - Intérieurs (3 images)
- `sol-resine-interieur-1.jpg` (1.83 MB) - Intérieur moderne élégant
- `sol-resine-interieur-2.jpg` (1.71 MB) - Salon contemporain
- `sol-resine-interieur-3.jpg` (1.62 MB) - Espace de vie épuré

#### Sol Résine - Garages (2 images)
- `sol-resine-garage-1.jpg` (3.02 MB) - Garage résidentiel professionnel
- `sol-resine-garage-2.jpg` (2.58 MB) - Revêtement ultra-résistant

#### Moquette de Pierre - Piscines (2 images)
- `moquette-pierre-piscine-1.jpg` (4.07 MB) - Plage de piscine drainante
- `moquette-pierre-piscine-2.jpg` (3.46 MB) - Contour piscine naturel

#### Moquette de Pierre - Terrasses (2 images)
- `moquette-pierre-terrasse-1.jpg` (2.10 MB) - Terrasse extérieure élégante
- `moquette-pierre-terrasse-2.jpg` (3.52 MB) - Terrasse contemporaine durable

### Utilisation par Page

| Page | Nombre d'images | Images utilisées |
|------|-----------------|------------------|
| Accueil Particuliers | 3 | interieur-1, interieur-2, piscine-1 |
| Moquette de Pierre | 4 | piscine-1/2, terrasse-1/2 |
| Réalisations Particuliers | 9 | Toutes les images (3 catégories) |

### Avantages
✅ Aspect professionnel et cohérent  
✅ Illustrations réalistes des produits  
✅ Diversité des applications (intérieur, garage, extérieur)  
✅ Qualité optimale pour le web (haute résolution)  
✅ Organisation claire par catégories
