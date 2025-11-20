# 🎨 Nouveau Design Professionnel L&C Résine

## Inspiration

Design inspiré des leaders du secteur :
- **Sika France** : Grande entreprise de produits chimiques pour la construction
- **Conica** : Swiss Flooring Solutions, spécialiste des revêtements sportifs

## 🎯 Objectifs du nouveau design

1. ✅ Apparence plus professionnelle et crédible
2. ✅ Design moderne et épuré
3. ✅ Mise en avant des avantages et de l'expertise
4. ✅ Grandes images immersives
5. ✅ Whitespace généreux pour une meilleure lisibilité
6. ✅ CTAs (Call-to-Actions) plus visibles et contrastés

## 🎨 Palette de couleurs professionnelle

### Couleurs principales
- **Navy Blue** : `#1a2847` - Couleur corporate principale (maintenue)
- **Rouge Accent** : `#d32f2f` - CTAs et éléments d'accent (nouveau, inspiré Sika)
- **Blanc** : `#ffffff` - Fond principal

### Couleurs neutres améliorées
- Gris 50-900 : Palette étendue pour plus de nuances
- Meilleurs contrastes pour l'accessibilité

### Gradients
- **Hero Overlay** : Navy → Blue (plus subtil)
- **Accent Buttons** : Rouge vif pour les CTAs
- Dégradé coloré maintenu pour les éléments décoratifs

## 📐 Typographie

### Style professionnel
- **Font Family** : Inter style (system fonts optimisés)
- **Poids** : 400 (normal), 500 (medium), 600 (semibold), 700 (bold), 800 (extrabold)
- **Tailles de titres** :
  - H1 : 3rem (48px) - Extrabold
  - H2 : 2.25rem (36px) - Bold
  - H3 : 1.75rem (28px) - Semibold
  - H4 : 1.375rem (22px) - Semibold
- **Corps de texte** : 1.0625rem (17px)
- **Letter-spacing** : -0.02em pour les titres (plus serré, plus moderne)
- **Line-height** : 1.8 pour le texte (meilleure lisibilité)

## 🧩 Nouveaux composants

### 1. Hero avec image full-width
```tsx
<div class="hero">
  <img src="..." alt="..." class="hero-image" />
  <div class="hero-content">
    <h1>Titre accrocheur</h1>
    <p>Description</p>
    <div>
      <a class="btn btn-primary btn-large">CTA Principal</a>
      <a class="btn btn-white btn-large">CTA Secondaire</a>
    </div>
  </div>
</div>
```

**Caractéristiques** :
- Image de fond full-width immersive
- Overlay sombre pour contraste texte
- Texte blanc sur image
- 2 boutons CTA (rouge + blanc)
- Hauteur : 85vh

### 2. Stats Section
```tsx
<section class="stats-section">
  <div class="stats-grid">
    <div class="stat-item">
      <div class="stat-number">15+</div>
      <div class="stat-label">Années d'expertise</div>
    </div>
    ...
  </div>
</section>
```

**Caractéristiques** :
- Fond gris clair
- Chiffres géants avec gradient
- 4 colonnes (responsive : 2 cols tablet, 1 col mobile)
- Effet "social proof"

### 3. Feature Boxes
```tsx
<div class="feature-boxes">
  <div class="feature-box">
    <div class="feature-box-icon"><i class="fas fa-icon"></i></div>
    <h3>Titre</h3>
    <p>Description</p>
  </div>
  ...
</div>
```

**Caractéristiques** :
- Bordure gauche rouge au hover
- Icône dans carré rouge avec gradient
- Effet lift au hover
- Grid responsive

### 4. Image + Text Section
```tsx
<div class="image-text-section">
  <div class="image-text-image">
    <img src="..." />
  </div>
  <div class="image-text-content">
    <h2>Titre</h2>
    <p>Texte</p>
    <ul>
      <li>Point 1</li>
      ...
    </ul>
    <a class="btn btn-primary">CTA</a>
  </div>
</div>
```

**Caractéristiques** :
- 2 colonnes 50/50
- Image avec effet zoom au hover
- Liste à puces avec checkmarks rouges
- Classe `.reverse` pour inverser l'ordre

### 5. Section Title
```tsx
<div class="section-title">
  <div class="section-title-small">SURTITRE</div>
  <h2>Titre Principal</h2>
  <p>Sous-titre descriptif</p>
</div>
```

**Caractéristiques** :
- Surtitre en majuscules rouges
- Centré
- Sous-titre gris max-width 800px

### 6. CTA Banner
```tsx
<div class="cta-banner">
  <div class="cta-banner-content">
    <h2>Titre</h2>
    <p>Description</p>
    <div>
      <a class="btn btn-primary btn-large">CTA 1</a>
      <a class="btn btn-white btn-large">CTA 2</a>
    </div>
  </div>
</div>
```

**Caractéristiques** :
- Fond navy avec gradient
- Animation de rotation subtile
- 2 CTAs centrés
- Texte blanc

## 🖼️ Images placeholder

6 images professionnelles téléchargées depuis Unsplash :

1. **hero-industrial.jpg** (274 KB) - Usine industrielle moderne
2. **hero-factory.jpg** (415 KB) - Intérieur d'usine
3. **industrial-floor-1.jpg** (238 KB) - Sol industriel
4. **industrial-floor-2.jpg** (199 KB) - Revêtement professionnel
5. **modern-home.jpg** (106 KB) - Intérieur maison moderne
6. **modern-interior.jpg** (144 KB) - Salon contemporain

**Emplacement** : `/public/static/images/placeholders/`

**Vous pouvez les remplacer** par vos vraies photos en gardant les mêmes noms de fichiers.

## 🎯 Boutons améliorés

### Primary Button (Rouge)
- Couleur : `#d32f2f` (rouge Sika-inspired)
- Hover : `#b71c1c` (rouge plus foncé)
- Effet : translateY(-2px) + ombre plus forte
- Utilisation : CTA principale (Devis, Contact, etc.)

### Secondary Button (Outline)
- Bordure navy
- Fond transparent
- Hover : Fond navy + texte blanc

### White Button (pour Hero sur fond sombre)
- Fond blanc
- Texte navy
- Utilisation : CTA secondaire sur hero

### Tailles
- `.btn` : Taille normale (1rem, 2rem padding)
- `.btn-large` : Taille grande (1.125rem, 3rem padding)

## 📱 Responsive Design

### Breakpoints
- **Desktop large** : 1400px+
- **Desktop** : 1024px - 1399px
- **Tablet landscape** : 768px - 1023px
- **Tablet portrait / Mobile** : < 767px
- **Small mobile** : < 480px

### Adaptations principales
- Image-text sections : 2 cols → 1 col
- Feature boxes : 3 cols → 2 cols → 1 col
- Stats grid : 4 cols → 2 cols → 1 col
- Hero content : Texte plus petit
- Boutons : Full-width sur mobile

## 📄 Pages refaites

### ✅ Page Accueil Professionnels (`/professionnels`)
- Hero avec image industrielle
- Stats section (15+ ans, 500+ projets, etc.)
- 6 feature boxes (Expertise, Garanties, Délais, etc.)
- Section image+texte "Solutions adaptées"
- Grille secteurs d'activité (6 cards)
- CTA Banner final

### ✅ Page Accueil Particuliers (`/particuliers`)
- Hero avec image maison moderne
- 6 feature boxes (Design, Entretien, Résistance, etc.)
- Section image+texte "Espaces sublimés"
- Grille applications (6 cards)
- Section image+texte "Moquette de pierre"
- CTA Banner final

### ⏳ À faire
- Prestations Professionnels
- Réalisations Professionnels
- Process & Normes
- Contact Professionnels
- Revêtements Particuliers
- Moquette de pierre
- Réalisations Particuliers
- Entretien
- Contact Particuliers
- Mentions légales
- CGV

## 🔄 Comment modifier les images

### Remplacer les images placeholder

1. **Préparez vos images** :
   - Format : JPG ou PNG
   - Taille recommandée :
     - Hero : 1600x900px minimum
     - Sections : 1200x800px
   - Poids : < 500 KB par image (optimisez avec TinyPNG)

2. **Nommez vos fichiers** :
   Utilisez les mêmes noms que les placeholders :
   - `hero-industrial.jpg` → Photo d'usine/industrie
   - `hero-factory.jpg` → Atelier industriel
   - `industrial-floor-1.jpg` → Sol résine industriel
   - `industrial-floor-2.jpg` → Application de résine
   - `modern-home.jpg` → Intérieur maison
   - `modern-interior.jpg` → Salon/pièce moderne

3. **Remplacez les fichiers** :
   ```bash
   # Via FTP
   Uploadez dans : /public/static/images/placeholders/
   
   # Via ligne de commande
   cp vos-photos/*.jpg /home/user/webapp/public/static/images/placeholders/
   ```

4. **Rebuild** :
   ```bash
   cd /home/user/webapp
   npm run build
   pm2 restart ecosystem.config.cjs
   ```

## 📊 Structure des pages

### Pattern recommandé pour une page

```
1. Hero (avec image)
2. Section titre + description
3. Feature boxes / Cards (3 ou 6)
4. Image + Text section
5. Section avec fond gris (cards ou contenu)
6. Image + Text section (reverse)
7. CTA Banner
```

## 🎨 Classes utilitaires disponibles

### Texte
- `.text-center`, `.text-left`, `.text-right`
- `.text-gradient` : Applique le gradient coloré

### Margins
- `.mt-1` à `.mt-4` : margin-top
- `.mb-1` à `.mb-4` : margin-bottom

### Padding
- `.px-1` à `.px-3` : padding horizontal
- `.py-1` à `.py-3` : padding vertical

### Flexbox
- `.d-flex` : display flex
- `.flex-column` : direction column
- `.align-center` : align-items center
- `.justify-center` : justify-content center
- `.gap-1` à `.gap-3` : gap entre éléments

## 📝 Recommandations

### Pour maintenir le design professionnel

1. **Whitespace** : Laissez respirer le contenu
2. **Hiérarchie** : Utilisez les section-title
3. **Images** : Privilégiez des photos réelles de vos chantiers
4. **CTAs** : 1-2 CTAs maximum par section
5. **Cohérence** : Gardez le même pattern sur toutes les pages
6. **Textes** : Phrases courtes, listes à puces pour la lisibilité

### Icons Font Awesome
Continuez d'utiliser Font Awesome 6.4.0 (déjà inclus) :
- Industriel : `fa-industry`, `fa-hard-hat`, `fa-warehouse`
- Services : `fa-shield-alt`, `fa-clock`, `fa-certificate`
- Contact : `fa-phone`, `fa-envelope`, `fa-map-marker-alt`

## 🚀 URLs de test

**Développement** : https://3000-ilq0pdknajhf66lmd8uqg-b32ec7bb.sandbox.novita.ai

**Pages à tester** :
- `/` - Accueil split
- `/professionnels` - Nouveau design ✨
- `/particuliers` - Nouveau design ✨
- Autres pages : ancien design (à mettre à jour)

## 📦 Commit

```
feat: Refonte complète design inspiré Sika & Conica

- Nouveau design professionnel inspiré des leaders du secteur
- Palette couleurs professionnelle avec rouge accent
- Hero sections avec grandes images immersives
- Feature boxes modernes avec icônes
- Stats section avec chiffres clés
- Sections image+texte alternées
- CTA banners avec animations
- Typographie améliorée (Inter font style)
- Whitespace généreux pour respiration
- Images placeholder professionnelles (Unsplash)
- Nouveaux composants: image-text-section, feature-boxes, stats-grid, cta-banner
- Responsive complet pour tous les breakpoints
- Pages Professionnels et Particuliers complètement refaites
```

Commit hash : `151ba13`

---

**Date de création** : 2025-11-20
**Dernière mise à jour** : 2025-11-20
