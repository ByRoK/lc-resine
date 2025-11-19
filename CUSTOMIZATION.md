# 🎨 Guide de Personnalisation - L&C Résine

Ce document vous guide pour personnaliser le site avec vos informations réelles.

---

## 📞 Informations de Contact

### Fichiers à modifier

#### 1. Footer (src/renderer.tsx)

Localisez la section Contact du footer (lignes ~85-90) :

```tsx
<div class="footer-section">
  <h4>Contact</h4>
  <p><i class="fas fa-phone"></i> 04 XX XX XX XX</p>        // ← Modifier ici
  <p><i class="fas fa-envelope"></i> contact@lc-resine.fr</p> // ← Modifier ici
  <p><i class="fas fa-map-marker-alt"></i> Rhône-Alpes</p>    // ← Modifier ici
</div>
```

**Remplacez par vos vraies informations** :
```tsx
<p><i class="fas fa-phone"></i> 04 12 34 56 78</p>
<p><i class="fas fa-envelope"></i> contact@votre-domaine.fr</p>
<p><i class="fas fa-map-marker-alt"></i> 123 Rue Exemple, 69000 Lyon</p>
```

#### 2. Pages Contact

**Contact Professionnels** (src/index.tsx, ligne ~520)
**Contact Particuliers** (src/index.tsx, ligne ~770)

Modifiez les cartes d'information de contact.

---

## 🏢 Mentions Légales

### Fichier à modifier : src/index.tsx (ligne ~835)

```tsx
<h2>Informations légales</h2>
<p><strong>Raison sociale :</strong> [À compléter]</p>
<p><strong>Forme juridique :</strong> [À compléter]</p>
<p><strong>Capital social :</strong> [À compléter]</p>
<p><strong>Siège social :</strong> [À compléter]</p>
<p><strong>SIRET :</strong> [À compléter]</p>
```

**Exemple complété** :
```tsx
<p><strong>Raison sociale :</strong> L&C Résine SARL</p>
<p><strong>Forme juridique :</strong> SARL au capital de 10 000€</p>
<p><strong>Capital social :</strong> 10 000€</p>
<p><strong>Siège social :</strong> 123 Rue de l'Industrie, 69000 Lyon</p>
<p><strong>SIRET :</strong> 123 456 789 00012</p>
<p><strong>TVA Intracommunautaire :</strong> FR12345678900</p>
<p><strong>RCS :</strong> Lyon B 123 456 789</p>
```

---

## 🔗 Réseaux Sociaux

### Fichier à modifier : src/renderer.tsx (lignes ~76-80)

```tsx
<div class="social-links">
  <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
  <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
  <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
</div>
```

**Remplacez les `#` par vos vraies URLs** :
```tsx
<a href="https://www.facebook.com/votre-page" aria-label="Facebook">
<a href="https://www.instagram.com/votre-compte" aria-label="Instagram">
<a href="https://www.linkedin.com/company/votre-entreprise" aria-label="LinkedIn">
```

---

## 📸 Ajouter Vos Photos de Réalisations

### 1. Photos Professionnels (src/index.tsx, ligne ~350)

Remplacez les URLs Unsplash par vos vraies photos :

```tsx
<div class="gallery-item">
  <img src="https://images.unsplash.com/..." alt="Réalisation 1" />
  <div class="gallery-overlay">
    <h4>Rénovation bassin Aludium</h4>
    <p>Revêtement époxy résistant aux produits chimiques</p>
  </div>
</div>
```

**Options pour vos photos** :

#### Option A : Photos hébergées sur Cloudflare
1. Téléchargez vos photos sur Cloudflare Images ou R2
2. Remplacez l'URL :
```tsx
<img src="https://votre-bucket.r2.cloudflarestorage.com/photo1.jpg" alt="..." />
```

#### Option B : Photos locales (recommandé pour petits sites)
1. Ajoutez vos photos dans `public/static/images/`
2. Référencez-les :
```tsx
<img src="/static/images/realisation-1.jpg" alt="..." />
```

#### Option C : Service externe (Cloudinary, imgix, etc.)
```tsx
<img src="https://res.cloudinary.com/votre-compte/image/upload/v1/photo.jpg" alt="..." />
```

### 2. Photos Particuliers (src/index.tsx, ligne ~635)

Même principe que pour les professionnels.

---

## 🎨 Ajouter Votre Logo

### Option 1 : Logo Texte (Actuel)

Fichier : `src/renderer.tsx` (ligne ~31)

```tsx
<a href="/" class="logo">L&C Résine</a>
```

### Option 2 : Logo Image

1. Ajoutez votre logo dans `public/static/images/logo.png`
2. Modifiez le header :

```tsx
<a href="/" class="logo">
  <img src="/static/images/logo.png" alt="L&C Résine" style="height: 50px;" />
</a>
```

3. Ajustez le CSS dans `public/static/style.css` :

```css
.logo img {
  height: 50px;
  width: auto;
}
```

---

## 🎨 Personnaliser les Couleurs

### Fichier : public/static/style.css (lignes 1-20)

```css
:root {
  /* Palette de couleurs L&C Résine */
  --color-navy: #1a2847;        /* Bleu marine principal */
  --color-blue: #2563eb;        /* Bleu */
  --color-cyan: #06b6d4;        /* Cyan */
  --color-green: #10b981;       /* Vert */
  --color-violet: #8b5cf6;      /* Violet */
  --color-pink: #ec4899;        /* Rose */
}
```

**Pour changer les couleurs** :
1. Utilisez un outil comme [Coolors](https://coolors.co/) pour créer votre palette
2. Remplacez les valeurs hexadécimales
3. Le dégradé s'adaptera automatiquement

**Exemple avec d'autres couleurs** :
```css
:root {
  --color-navy: #003366;        /* Bleu marine foncé */
  --color-blue: #0066cc;        /* Bleu vif */
  --color-cyan: #00ccff;        /* Cyan clair */
  --color-green: #00cc66;       /* Vert émeraude */
  --color-violet: #9933cc;      /* Violet profond */
  --color-pink: #ff3366;        /* Rose vif */
}
```

---

## ✏️ Modifier les Contenus

### Textes d'Accroche

#### Page d'accueil (src/index.tsx, ligne ~20)
```tsx
<p style="color: white; font-size: 1.125rem;">
  Experts en revêtements de sols professionnels et décoratifs
</p>
```

#### Accueil Professionnels (ligne ~36)
```tsx
<h1>Des sols en résine haute performance pour environnements exigeants</h1>
<p>Solutions industrielles pour l'aéronautique, l'agroalimentaire...</p>
```

#### Accueil Particuliers (ligne ~450)
```tsx
<h1>Des sols décoratifs résistants et élégants pour votre maison</h1>
<p>Terrasses, garages, intérieurs, escaliers...</p>
```

### Descriptions de Prestations

Chaque prestation se trouve dans les sections correspondantes.

**Exemple** (ligne ~145) :
```tsx
<h3>Revêtement résine époxy</h3>
<p>Résistance chimique exceptionnelle, idéal pour...</p>
```

Personnalisez selon vos spécialités et votre expérience.

---

## 📋 Ajouter des Témoignages Réels

### Fichier : src/index.tsx (ligne ~670)

```tsx
<blockquote style="border-left: 4px solid var(--color-blue); padding-left: 1rem;">
  <p>"Équipe professionnelle et résultat magnifique !"</p>
  <footer>— Marie D., Lyon</footer>
</blockquote>
```

**Remplacez par vos vrais témoignages** :
```tsx
<blockquote style="border-left: 4px solid var(--color-blue); padding-left: 1rem;">
  <p>"L&C Résine a rénové notre entrepôt en 3 jours. Travail impeccable et équipe très pro."</p>
  <footer>— Jean Dupont, Directeur Logistique, Lyon</footer>
</blockquote>
```

---

## 🛠️ Workflow de Personnalisation

### Étape par Étape

1. **Ouvrir le projet**
```bash
cd /home/user/webapp
```

2. **Modifier les fichiers nécessaires**
   - `src/index.tsx` pour le contenu
   - `src/renderer.tsx` pour le header/footer
   - `public/static/style.css` pour les couleurs
   - `public/static/app.js` pour les interactions (si besoin)

3. **Tester localement**
```bash
npm run build
pm2 restart lc-resine

# Vérifier sur http://localhost:3000
```

4. **Commit vos changements**
```bash
git add .
git commit -m "Personnalisation: ajout informations réelles"
```

5. **Déployer**
```bash
npm run deploy:prod
```

---

## 📝 Checklist de Personnalisation

### Obligatoire avant mise en production

- [ ] ✅ Numéro de téléphone réel
- [ ] ✅ Email de contact
- [ ] ✅ Adresse complète
- [ ] ✅ Informations SIRET/RCS
- [ ] ✅ Capital social
- [ ] ✅ TVA intracommunautaire
- [ ] ✅ Raison sociale exacte

### Fortement Recommandé

- [ ] ✅ Logo L&C Résine
- [ ] ✅ Photos de réalisations réelles
- [ ] ✅ Témoignages clients authentiques
- [ ] ✅ Liens réseaux sociaux
- [ ] ✅ Zone d'intervention précise
- [ ] ✅ Années d'expérience

### Optionnel mais Valorisant

- [ ] Certifications et labels
- [ ] Assurances professionnelles
- [ ] Partenaires et fournisseurs
- [ ] Garanties spécifiques
- [ ] Prix et distinctions

---

## 🎯 Conseils de Personnalisation

### 1. Photos de Qualité
- Utilisez des photos HD (minimum 1920x1080)
- Préférez vos vraies réalisations
- Montrez des avant/après impressionnants
- Incluez des vues d'ensemble et détails

### 2. Textes Authentiques
- Utilisez votre vraie expertise
- Soyez précis sur vos prestations
- Mentionnez vos spécialités
- Ajoutez des détails techniques

### 3. SEO Local
Dans `src/renderer.tsx`, ajoutez :
```tsx
<meta name="description" content="L&C Résine - Spécialiste revêtements sols résine à Lyon et Rhône-Alpes. Époxy, polyuréthane, moquette de pierre." />
<meta name="keywords" content="résine époxy Lyon, sol industriel Rhône-Alpes, moquette pierre Lyon" />
```

### 4. Conformité RGPD
Ajoutez une page de politique de confidentialité si vous collectez des données via les formulaires.

---

## 🆘 Besoin d'Aide ?

Si vous rencontrez des difficultés :
1. Consultez le `README.md` pour la documentation technique
2. Consultez le `DEPLOYMENT.md` pour le déploiement
3. Contactez le support technique

---

**Dernière mise à jour** : 2025-11-19  
**Version** : 1.0  
**Prêt pour personnalisation** : ✅
