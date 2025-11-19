# 📝 Guide de Modification du Contenu - L&C Résine

## 🎯 Guide pour Modifier Facilement Votre Site

Ce guide vous explique comment modifier les images, textes et contenus de votre site sans connaissances techniques approfondies.

---

## 📸 **1. MODIFIER LES IMAGES**

### A. Images des Réalisations (Professionnels et Particuliers)

#### Étape 1 : Préparer vos images
```
✅ Format recommandé : JPG ou PNG
✅ Taille recommandée : 1920x1080 pixels (Full HD)
✅ Poids : Maximum 500 KB par image (compressez sur tinypng.com si besoin)
✅ Nommage : realisation-pro-01.jpg, realisation-pro-02.jpg, etc.
```

#### Étape 2 : Accéder au dossier des images

**Option A : Via FTP (après déploiement sur Cloudflare)**
```
1. Ouvrir FileZilla ou votre client FTP
2. Connectez-vous à votre projet
3. Naviguez vers : /public/static/images/realisations/
4. Glissez-déposez vos nouvelles images
5. Remplacez les anciennes (même nom de fichier)
```

**Option B : Via GitHub (recommandé)**
```
1. Allez sur votre repository GitHub
2. Naviguez vers : public/static/images/realisations/
3. Cliquez sur "Upload files"
4. Glissez-déposez vos nouvelles images
5. Commit les changements
6. Cloudflare se redéploie automatiquement
```

**Option C : Via ligne de commande (technique)**
```bash
cd /home/user/webapp/public/static/images/realisations/
# Remplacez l'image existante
cp /chemin/vers/nouvelle-image.jpg realisation-pro-01.jpg
```

#### Étape 3 : Ajouter une NOUVELLE image à la gallery

Éditez le fichier : `/home/user/webapp/src/index.tsx`

**Pour les Professionnels** (ligne ~241-289) :
```tsx
// Cherchez la section "gallery-grid" dans /professionnels/realisations
// Ajoutez ce bloc APRÈS les images existantes :

<div class="gallery-item">
  <img src="/static/images/realisations/realisation-pro-11.jpg" alt="Votre description" />
  <div class="gallery-overlay">
    <h4>Titre de votre réalisation</h4>
    <p>Description courte de la réalisation</p>
  </div>
</div>
```

**Pour les Particuliers** (ligne ~748-794) :
```tsx
// Même principe dans /particuliers/realisations
<div class="gallery-item">
  <img src="/static/images/realisations/realisation-particulier-01.jpg" alt="Votre description" />
  <div class="gallery-overlay">
    <h4>Titre de votre réalisation</h4>
    <p>Description courte</p>
  </div>
</div>
```

#### Étape 4 : Rebuild après modification
```bash
cd /home/user/webapp
npm run build
wrangler pages deploy dist --project-name lc-resine
```

---

### B. Modifier le Logo

#### Étape 1 : Préparer votre nouveau logo
```
✅ Format : PNG avec fond transparent (recommandé)
✅ Dimensions : 400x200 pixels environ
✅ Poids : Maximum 100 KB
✅ Nom : logo-lc-resine.png
```

#### Étape 2 : Remplacer le logo
```
1. Allez dans : /public/static/images/
2. Remplacez : logo-lc-resine.png
3. Gardez le MÊME nom de fichier
4. Rebuild et redéploiement automatique
```

Le logo sera automatiquement mis à jour dans :
- ✅ Header (toutes les pages)
- ✅ Footer
- ✅ Favicon (icône du navigateur)

---

## ✏️ **2. MODIFIER LES TEXTES**

### A. Modifier le Contenu des Pages

Tous les contenus se trouvent dans : `/home/user/webapp/src/index.tsx`

#### Exemple : Modifier la page d'accueil Professionnels

**Ligne ~54-97** :
```tsx
app.get('/professionnels', (c) => {
  return c.render(
    <div class="container section">
      <div class="hero">
        <div class="hero-content">
          <h1>
            Solutions Professionnelles en Résine 
            <span class="badge">🇫🇷 Intervention dans toute la France</span>
          </h1>
          <p>
            MODIFIEZ CE TEXTE ICI - Votre nouveau contenu...
          </p>
          <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <a href="/professionnels/prestations" class="btn btn-primary btn-large">
              Découvrir nos prestations
            </a>
          </div>
        </div>
      </div>
      
      {/* Modifiez les cards ci-dessous */}
      <div class="card-grid">
        <div class="card">
          <div class="card-icon">🏭</div>
          <h3>Titre de la Card</h3>
          <p>Description de la card...</p>
        </div>
      </div>
    </div>,
    { title: 'L&C Résine - Professionnels', type: 'pro' }
  )
})
```

#### Zones de Texte Fréquemment Modifiées

| Zone | Ligne Approx. | Description |
|------|---------------|-------------|
| Homepage split | 8-51 | Texte page d'accueil choix |
| Pro - Accueil | 54-97 | Contenu principal Pro |
| Pro - Prestations | 100-225 | Liste des 8 services |
| Pro - Réalisations | 228-303 | Descriptions photos |
| Pro - Process | 306-420 | Étapes et normes |
| Particuliers - Accueil | 538-587 | Contenu principal Particuliers |
| Particuliers - Revêtements | 590-732 | 6 types de sols |
| Mentions Légales | 985-1056 | Infos légales |

---

### B. Modifier les Informations de Contact

**Dans le fichier** : `/home/user/webapp/src/renderer.tsx`

**Footer Contact (ligne 100-104)** :
```tsx
<div class="footer-section">
  <h4>Contact</h4>
  <p><i class="fas fa-phone"></i> 06 69 98 01 69</p>  {/* MODIFIEZ ICI */}
  <p><i class="fas fa-envelope"></i> secretariat@lc-resine.fr</p>  {/* MODIFIEZ ICI */}
  <p><i class="fas fa-map-marker-alt"></i> 9 Rue des Payssots, 82700 Finhan</p>  {/* MODIFIEZ ICI */}
</div>
```

**Mentions Légales (ligne 985-1000 de index.tsx)** :
```tsx
<p><strong>Raison sociale :</strong> L&C RÉSINE</p>
<p><strong>Forme juridique :</strong> SAS au capital de 1 000€</p>
<p><strong>SIRET :</strong> 988 347 118</p>
{/* MODIFIEZ CES INFORMATIONS */}
```

---

## 🎨 **3. AJOUTER DU NOUVEAU CONTENU**

### A. Ajouter une Nouvelle Prestation (Professionnels)

Dans `/src/index.tsx`, ligne ~100 (section Prestations) :

```tsx
{/* Ajoutez cette nouvelle card après les 8 existantes */}
<div class="service-item">
  <h3>🎯 Nouvelle Prestation</h3>
  <p>
    <strong>Description :</strong> Votre description...
  </p>
  <p>
    <strong>Applications :</strong> Domaines d'application...
  </p>
  <p>
    <strong>Avantages :</strong> Liste des avantages...
  </p>
</div>
```

### B. Ajouter un Nouveau Type de Revêtement (Particuliers)

Dans `/src/index.tsx`, ligne ~590 (section Revêtements) :

```tsx
<div class="card">
  <div class="card-icon">✨</div>
  <h3>Nouveau Revêtement</h3>
  <p><strong>Caractéristiques :</strong> Description...</p>
  <p><strong>Applications :</strong> Où l'utiliser...</p>
  <p><strong>Avantages :</strong> Points forts...</p>
</div>
```

### C. Ajouter une Nouvelle Page

#### Étape 1 : Créer la route dans `/src/index.tsx`

```tsx
// Ajoutez à la fin du fichier, avant "export default app"

app.get('/nouvelle-page', (c) => {
  return c.render(
    <div class="container section">
      <h1>Titre de la Nouvelle Page</h1>
      <p>Contenu de votre page...</p>
      
      {/* Cards, images, formulaires... */}
    </div>,
    { title: 'Nouvelle Page - L&C Résine', type: 'pro' } // ou 'particulier'
  )
})
```

#### Étape 2 : Ajouter le lien dans la navigation

Dans `/src/renderer.tsx`, ajoutez le lien dans le menu approprié :

```tsx
{/* Pour le menu Pro (ligne ~35-40) */}
<nav>
  <ul class="nav-menu">
    <li><a href="/professionnels">Accueil</a></li>
    <li><a href="/professionnels/prestations">Prestations</a></li>
    <li><a href="/nouvelle-page">Nouveau Lien</a></li>  {/* AJOUTEZ ICI */}
    ...
  </ul>
</nav>
```

---

## 🔧 **4. WORKFLOW DE MODIFICATION**

### Processus Standard

```
1. ÉDITER
   └─ Modifiez les fichiers sources (index.tsx, renderer.tsx, style.css)

2. TESTER LOCALEMENT
   └─ npm run build
   └─ pm2 restart lc-resine
   └─ Testez sur http://localhost:3000

3. COMMIT GIT
   └─ git add .
   └─ git commit -m "Description des modifications"

4. POUSSER SUR GITHUB
   └─ git push origin main

5. DÉPLOYER SUR CLOUDFLARE
   └─ npm run deploy:prod
   OU
   └─ Cloudflare redéploie automatiquement depuis GitHub
```

---

## 📁 **5. STRUCTURE DES FICHIERS**

### Fichiers à Connaître

```
webapp/
├── src/
│   ├── index.tsx              ← 🎯 TOUS LES CONTENUS DES PAGES
│   └── renderer.tsx           ← Header/Footer/Navigation
│
├── public/static/
│   ├── style.css              ← Styles et couleurs
│   ├── app.js                 ← Interactions JavaScript
│   └── images/
│       ├── logo-lc-resine.png     ← Logo
│       └── realisations/
│           ├── realisation-pro-01.jpg    ← Photos Pro
│           ├── realisation-pro-02.jpg
│           └── ...
│
├── wrangler.jsonc             ← Configuration Cloudflare
└── package.json               ← Scripts npm
```

### Quels Fichiers Modifier ?

| Pour Modifier... | Fichier à Éditer |
|------------------|------------------|
| Contenu des pages | `/src/index.tsx` |
| Header/Footer/Menu | `/src/renderer.tsx` |
| Couleurs/Styles | `/public/static/style.css` |
| Photos réalisations | `/public/static/images/realisations/` |
| Logo | `/public/static/images/logo-lc-resine.png` |
| Comportements JS | `/public/static/app.js` |

---

## 🎨 **6. PERSONNALISATION DES STYLES**

### Modifier les Couleurs

Dans `/public/static/style.css`, ligne ~6-17 :

```css
:root {
  /* Modifiez ces couleurs */
  --color-navy: #1a2847;          /* Bleu marine principal */
  --color-blue: #2563eb;          /* Bleu */
  --color-cyan: #06b6d4;          /* Cyan */
  --color-green: #10b981;         /* Vert */
  --color-violet: #8b5cf6;        /* Violet */
  --color-pink: #ec4899;          /* Rose */
  
  /* Le gradient utilise ces couleurs */
  --gradient-main: linear-gradient(135deg, 
    #2563eb 0%,    /* Bleu */
    #06b6d4 25%,   /* Cyan */
    #10b981 50%,   /* Vert */
    #8b5cf6 75%,   /* Violet */
    #ec4899 100%   /* Rose */
  );
}
```

### Modifier les Espacements

```css
:root {
  --spacing-xs: 0.5rem;   /* Petit */
  --spacing-sm: 1rem;     /* Standard */
  --spacing-md: 1.5rem;   /* Moyen */
  --spacing-lg: 2rem;     /* Large */
  --spacing-xl: 3rem;     /* Extra-large */
}
```

---

## 🚀 **7. DÉPLOIEMENT APRÈS MODIFICATIONS**

### Commandes à Retenir

```bash
# 1. Tester localement
npm run build
pm2 restart lc-resine

# 2. Commit Git
git add .
git commit -m "Modification des images et contenus"
git push origin main

# 3. Déployer sur Cloudflare
npm run deploy:prod

# Alternative : Déploiement manuel
wrangler pages deploy dist --project-name lc-resine
```

---

## ❓ **8. AIDE RAPIDE**

### Problèmes Fréquents

#### "Mes modifications ne s'affichent pas"
```bash
# Solution 1 : Vider le cache du navigateur
Ctrl+Shift+R (Windows) ou Cmd+Shift+R (Mac)

# Solution 2 : Rebuild complet
cd /home/user/webapp
rm -rf dist .wrangler
npm run build
pm2 restart lc-resine
```

#### "L'image ne s'affiche pas"
```
✅ Vérifiez le nom du fichier (sensible à la casse)
✅ Vérifiez l'extension (.jpg ou .png)
✅ Vérifiez le chemin : /static/images/realisations/nom-fichier.jpg
✅ Vérifiez la taille de l'image (max 5 MB)
```

#### "Le site est cassé après modification"
```bash
# Revenir à la version précédente
git log --oneline  # Voir l'historique
git revert HEAD    # Annuler le dernier commit
```

---

## 📞 **9. BESOIN D'AIDE ?**

### Fichiers de Documentation

- 📄 **README.md** - Vue d'ensemble du projet
- 📄 **DEPLOYMENT.md** - Guide de déploiement complet
- 📄 **RESPONSIVE.md** - Guide responsive
- 📄 **Ce fichier** - Modification du contenu

### Contact

Pour toute question technique :
- Contactez votre développeur
- Consultez la documentation Cloudflare Pages
- GitHub Issues de votre repository

---

## 🎯 **RÉSUMÉ RAPIDE**

### Pour Modifier une Photo :
1. Placez votre image dans `/public/static/images/realisations/`
2. Nom : `realisation-pro-XX.jpg`
3. `npm run build && npm run deploy:prod`

### Pour Modifier un Texte :
1. Ouvrez `/src/index.tsx`
2. Trouvez la ligne concernée (numéros donnés dans ce guide)
3. Modifiez le texte entre `<p>` et `</p>` ou `<h1>` et `</h1>`
4. `npm run build && npm run deploy:prod`

### Pour Ajouter du Contenu :
1. Copiez un bloc existant (card, service-item, etc.)
2. Collez-le après les existants
3. Modifiez le contenu
4. `npm run build && npm run deploy:prod`

---

**Dernière mise à jour** : 19 janvier 2025  
**Version** : 1.0.0
