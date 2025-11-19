# 🚀 Guide de Déploiement Cloudflare Pages avec Domaine OVH

## 🎯 Objectif

Déployer votre site L&C Résine sur **Cloudflare Pages (gratuit)** et utiliser votre domaine **www.lc-resine.fr** hébergé chez OVH.

---

## 📋 Prérequis

✅ Compte Cloudflare (gratuit) - [cloudflare.com](https://dash.cloudflare.com/sign-up)  
✅ Compte GitHub - [github.com](https://github.com)  
✅ Domaine OVH : www.lc-resine.fr  
✅ Accès à l'espace client OVH

---

## 🔄 Étape 1 : Préparer le Repository GitHub

### 1.1 Vérifier que le code est poussé sur GitHub

```bash
cd /home/user/webapp

# Vérifier l'état Git
git status

# Si des modifications non commitées
git add .
git commit -m "Préparation déploiement Cloudflare"

# Pousser sur GitHub
git push origin main
```

### 1.2 Vérifier le Repository GitHub

Allez sur votre repository GitHub et vérifiez que tous les fichiers sont présents :
- ✅ `src/`
- ✅ `public/`
- ✅ `package.json`
- ✅ `wrangler.jsonc`
- ✅ `vite.config.ts`

---

## ☁️ Étape 2 : Configurer Cloudflare Pages

### 2.1 Créer un Compte Cloudflare (si besoin)

1. Allez sur [cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up)
2. Créez un compte gratuit
3. Vérifiez votre email

### 2.2 Créer un Projet Cloudflare Pages

#### Option A : Via le Dashboard Cloudflare (Interface Graphique)

1. **Connectez-vous à Cloudflare Dashboard**
   - URL : https://dash.cloudflare.com

2. **Allez dans Pages**
   - Menu gauche → **Pages**
   - Cliquez sur **"Create a project"** ou **"Create application"**

3. **Connecter GitHub**
   - Sélectionnez **"Connect to Git"**
   - Choisissez **GitHub**
   - Autorisez Cloudflare à accéder à votre GitHub
   - Sélectionnez votre repository **"webapp"** ou **"lc-resine"**

4. **Configurer le Build**
   ```
   Production branch: main
   Build command: npm run build
   Build output directory: dist
   Root directory: (laissez vide)
   ```

5. **Variables d'environnement**
   - Aucune nécessaire pour l'instant
   - Cliquez sur **"Save and Deploy"**

6. **Premier Déploiement**
   - Cloudflare va builder et déployer votre site
   - Durée : 2-3 minutes
   - Vous recevrez une URL temporaire : `https://lc-resine-xxx.pages.dev`

#### Option B : Via Wrangler CLI (Ligne de Commande)

```bash
cd /home/user/webapp

# 1. Installer Wrangler globalement (si pas déjà fait)
npm install -g wrangler

# 2. S'authentifier à Cloudflare
wrangler login
# Une page s'ouvre dans le navigateur, autorisez l'accès

# 3. Créer le projet Pages
wrangler pages project create lc-resine --production-branch main

# 4. Build et déployer
npm run build
wrangler pages deploy dist --project-name lc-resine

# 5. Vous recevrez l'URL de production
# https://lc-resine.pages.dev
```

---

## 🌐 Étape 3 : Configurer le Domaine OVH

Maintenant que votre site est sur Cloudflare, vous allez pointer votre domaine OVH vers Cloudflare.

### 3.1 Récupérer les Informations Cloudflare

1. **Dans Cloudflare Dashboard**
   - Pages → Votre projet **lc-resine**
   - Onglet **"Custom domains"**
   - Cliquez sur **"Set up a custom domain"**
   - Entrez : `www.lc-resine.fr`
   - Cloudflare vous donnera les instructions DNS

### 3.2 Configuration DNS sur OVH

#### Méthode Recommandée : CNAME

1. **Connectez-vous à l'Espace Client OVH**
   - URL : https://www.ovh.com/manager/
   - Identifiez-vous

2. **Accédez à la Zone DNS**
   - Menu gauche → **"Noms de domaine"**
   - Cliquez sur **lc-resine.fr**
   - Onglet **"Zone DNS"**

3. **Ajouter un Enregistrement CNAME**
   
   Cliquez sur **"Ajouter une entrée"**
   
   ```
   Type de l'enregistrement : CNAME
   Sous-domaine : www
   Cible : lc-resine.pages.dev
   TTL : Auto ou 3600
   ```

4. **Cliquez sur "Confirmer"**

5. **Attendre la Propagation DNS**
   - Durée : 5 minutes à 48 heures (généralement 1-2 heures)
   - Test : `nslookup www.lc-resine.fr`

### 3.3 Alternative : Utiliser Cloudflare comme Serveur DNS (Plus Avancé)

Si vous voulez bénéficier de toutes les fonctionnalités Cloudflare (cache, CDN, analytics) :

1. **Dans Cloudflare Dashboard**
   - Cliquez sur **"Add a site"**
   - Entrez : `lc-resine.fr` (sans www)
   - Suivez les instructions

2. **Cloudflare vous donnera 2 nameservers** :
   ```
   Exemple :
   clark.ns.cloudflare.com
   iris.ns.cloudflare.com
   ```

3. **Modifier les Nameservers OVH**
   - Dans OVH Manager → lc-resine.fr
   - Onglet **"Serveurs DNS"**
   - Cliquez sur **"Modifier les serveurs DNS"**
   - Remplacez par les nameservers Cloudflare
   - **ATTENTION** : Cela transfère la gestion DNS complète à Cloudflare

4. **Dans Cloudflare DNS**
   - Ajoutez l'enregistrement automatique pour Pages
   - Cloudflare le fait souvent automatiquement

---

## 🔒 Étape 4 : Activer HTTPS

### 4.1 SSL/TLS Automatique

Cloudflare active automatiquement HTTPS :

1. **Dans Cloudflare Dashboard**
   - SSL/TLS → Overview
   - Mode : **"Full"** ou **"Flexible"**
   - Certificat SSL : Généré automatiquement

2. **Forcer HTTPS**
   - SSL/TLS → Edge Certificates
   - Activez **"Always Use HTTPS"**

3. **Vérification**
   - Votre site sera accessible sur `https://www.lc-resine.fr`
   - Redirection automatique HTTP → HTTPS

---

## ✅ Étape 5 : Vérification et Tests

### 5.1 Tests de Base

```bash
# Test DNS
nslookup www.lc-resine.fr

# Test HTTPS
curl -I https://www.lc-resine.fr

# Test en navigateur
# Ouvrez : https://www.lc-resine.fr
```

### 5.2 Checklist de Vérification

- [ ] Site accessible sur `https://www.lc-resine.fr`
- [ ] Redirection automatique HTTP → HTTPS
- [ ] Certificat SSL valide (cadenas vert)
- [ ] Images chargées correctement
- [ ] Navigation fonctionne
- [ ] Formulaires fonctionnent
- [ ] Responsive sur mobile
- [ ] Menu hamburger fonctionne (mobile)

---

## 🔄 Étape 6 : Déploiement Automatique

### 6.1 Configuration Auto-Deploy depuis GitHub

Si vous avez connecté votre repository GitHub à Cloudflare Pages :

✅ **Chaque push sur GitHub redéploie automatiquement le site**

```bash
# Workflow type
git add .
git commit -m "Mise à jour contenu"
git push origin main

# Cloudflare détecte le push et redéploie automatiquement
# Durée : 2-3 minutes
```

### 6.2 Déploiement Manuel

Si vous préférez contrôler les déploiements :

```bash
cd /home/user/webapp

# 1. Build
npm run build

# 2. Déployer
wrangler pages deploy dist --project-name lc-resine

# 3. Le site est mis à jour immédiatement
```

---

## 🎯 Étape 7 : Configuration Avancée (Optionnel)

### 7.1 Redirection www ↔ sans www

**Objectif** : Rediriger `lc-resine.fr` vers `www.lc-resine.fr`

#### Dans Cloudflare (si DNS géré par Cloudflare) :

1. **Rules → Page Rules** (Plan gratuit : 3 règles max)
   ```
   URL : lc-resine.fr/*
   Setting : Forwarding URL (301 - Permanent Redirect)
   Destination : https://www.lc-resine.fr/$1
   ```

#### Dans OVH (si DNS géré par OVH) :

1. **Zone DNS → Ajouter entrée**
   ```
   Type : Redirection web
   Domaine : lc-resine.fr
   Cible : https://www.lc-resine.fr
   Type de redirection : Permanente (301)
   ```

### 7.2 Google Analytics (Optionnel)

Pour tracker les visiteurs :

1. Créez un compte Google Analytics
2. Récupérez votre ID de suivi (G-XXXXXXXXXX)
3. Ajoutez dans `/src/renderer.tsx` (ligne ~19, dans `<head>`) :

```tsx
{/* Google Analytics */}
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script dangerouslySetInnerHTML={{
  __html: `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `
}}></script>
```

### 7.3 Optimisations Cloudflare

**Cache automatique** : Activé par défaut  
**Minification** : Optimise CSS/JS/HTML automatiquement  
**CDN mondial** : Contenu servi depuis 300+ datacenters

---

## 📊 Étape 8 : Monitoring

### 8.1 Analytics Cloudflare

Dashboard Cloudflare → Pages → lc-resine → Analytics

Vous verrez :
- 📈 Nombre de visiteurs
- 🌍 Pays des visiteurs
- 📱 Appareils (desktop/mobile)
- ⚡ Performance du site

### 8.2 Logs de Déploiement

Dashboard → Pages → lc-resine → Deployments

Vous verrez :
- ✅ Déploiements réussis
- ❌ Déploiements échoués
- 📝 Logs de build
- ⏱️ Durée des builds

---

## 🆘 Dépannage

### Problème : "Site not found"

**Solution** :
```bash
# Vérifier le déploiement
wrangler pages deployment list --project-name lc-resine

# Redéployer si besoin
npm run build
wrangler pages deploy dist --project-name lc-resine
```

### Problème : "DNS not resolving"

**Solution** :
```bash
# Vérifier DNS
nslookup www.lc-resine.fr

# Attendre propagation DNS (jusqu'à 48h)
# Tester avec : https://www.whatsmydns.net/#CNAME/www.lc-resine.fr
```

### Problème : "SSL Certificate Error"

**Solution** :
1. Dashboard Cloudflare → SSL/TLS
2. Mode : Changez en "Flexible" ou "Full"
3. Attendez 5-10 minutes
4. Testez à nouveau

### Problème : "Build failed"

**Solution** :
```bash
# Tester en local
cd /home/user/webapp
npm run build

# Si erreurs, corrigez-les
# Puis redéployez
npm run deploy:prod
```

---

## 📝 Récapitulatif des URLs

| Type | URL |
|------|-----|
| **Production Cloudflare** | https://lc-resine.pages.dev |
| **Votre Domaine** | https://www.lc-resine.fr |
| **Dashboard Cloudflare** | https://dash.cloudflare.com |
| **OVH Manager** | https://www.ovh.com/manager/ |
| **GitHub Repository** | https://github.com/[votre-user]/webapp |

---

## 🎉 Félicitations !

Votre site L&C Résine est maintenant :
- ✅ Déployé sur Cloudflare Pages (gratuit, illimité)
- ✅ Accessible via votre domaine OVH (www.lc-resine.fr)
- ✅ Sécurisé avec HTTPS automatique
- ✅ Distribué sur CDN mondial (performance optimale)
- ✅ Auto-déployé depuis GitHub (chaque push)

---

## 📞 Support

- 📘 **Documentation Cloudflare Pages** : https://developers.cloudflare.com/pages/
- 📘 **Documentation OVH DNS** : https://docs.ovh.com/fr/domains/
- 📘 **Documentation Wrangler** : https://developers.cloudflare.com/workers/wrangler/

---

**Dernière mise à jour** : 19 janvier 2025  
**Version** : 1.0.0
