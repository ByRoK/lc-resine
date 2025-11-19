# 🚀 Guide de Déploiement - L&C Résine

## 📋 Table des Matières
1. [Prérequis](#prérequis)
2. [Déploiement sur Cloudflare Pages](#déploiement-sur-cloudflare-pages)
3. [Configuration du Domaine Personnalisé](#configuration-du-domaine-personnalisé)
4. [Variables d'Environnement](#variables-denvironnement)
5. [Maintenance](#maintenance)

---

## Prérequis

### Compte Cloudflare
- Créer un compte gratuit sur [Cloudflare](https://www.cloudflare.com)
- Vérifier votre email

### Installation Locale
```bash
# Node.js 18+ requis
node --version

# Installer wrangler globalement
npm install -g wrangler

# Vérifier l'installation
wrangler --version
```

---

## Déploiement sur Cloudflare Pages

### Étape 1 : Authentification

```bash
# Se connecter à Cloudflare
wrangler login

# Vérifier l'authentification
wrangler whoami
```

### Étape 2 : Build du Projet

```bash
# Naviguer vers le projet
cd /home/user/webapp

# Installer les dépendances (si nécessaire)
npm install

# Build de production
npm run build
```

Le build crée le dossier `dist/` avec :
- `_worker.js` : Application Hono compilée
- `_routes.json` : Configuration des routes
- `static/` : Fichiers CSS et JavaScript

### Étape 3 : Créer le Projet Cloudflare Pages

```bash
# Créer le projet (première fois seulement)
npx wrangler pages project create lc-resine \
  --production-branch main \
  --compatibility-date 2025-11-19
```

**Note** : Cette commande ne doit être exécutée qu'une seule fois.

### Étape 4 : Déployer

```bash
# Déploiement en production
npm run deploy:prod

# Ou manuellement
npx wrangler pages deploy dist --project-name lc-resine
```

### Étape 5 : Vérifier le Déploiement

Après le déploiement, vous recevrez deux URLs :
- **Production** : `https://lc-resine.pages.dev`
- **Preview** : `https://[branch-name].lc-resine.pages.dev`

Testez les URLs principales :
```bash
# Page d'accueil
curl https://lc-resine.pages.dev

# Professionnels
curl https://lc-resine.pages.dev/professionnels

# Particuliers
curl https://lc-resine.pages.dev/particuliers
```

---

## Configuration du Domaine Personnalisé

### Option 1 : Domaine Cloudflare

Si votre domaine est déjà sur Cloudflare :

```bash
# Ajouter un domaine personnalisé
npx wrangler pages domain add votre-domaine.com \
  --project-name lc-resine
```

### Option 2 : Domaine Externe

1. Accédez au [Dashboard Cloudflare Pages](https://dash.cloudflare.com/pages)
2. Sélectionnez le projet `lc-resine`
3. Allez dans **Custom domains**
4. Cliquez sur **Set up a domain**
5. Entrez votre domaine (ex: `www.lc-resine.fr`)
6. Suivez les instructions pour configurer les DNS :

**Enregistrement CNAME** :
```
Name: www
Target: lc-resine.pages.dev
```

**Enregistrement CNAME pour root** (si supporté) :
```
Name: @
Target: lc-resine.pages.dev
```

### Vérification DNS

```bash
# Vérifier les enregistrements DNS
dig www.votre-domaine.com CNAME
nslookup www.votre-domaine.com
```

---

## Variables d'Environnement

### Configuration des Secrets

Pour ajouter des variables d'environnement ou des secrets :

```bash
# Ajouter un secret
npx wrangler pages secret put API_KEY --project-name lc-resine

# Lister les secrets
npx wrangler pages secret list --project-name lc-resine

# Supprimer un secret
npx wrangler pages secret delete API_KEY --project-name lc-resine
```

### Variables d'Environnement Non-Secrètes

Via le Dashboard Cloudflare :
1. Accédez au projet `lc-resine`
2. Allez dans **Settings** > **Environment variables**
3. Ajoutez vos variables :
   - `NODE_ENV=production`
   - `SITE_URL=https://www.lc-resine.fr`

---

## Maintenance

### Mises à Jour du Site

```bash
# 1. Apporter vos modifications au code
# 2. Tester localement
npm run build
pm2 restart lc-resine

# 3. Commit les changements
git add .
git commit -m "Description des modifications"

# 4. Redéployer
npm run deploy:prod
```

### Rollback (Revenir à une Version Précédente)

Via le Dashboard Cloudflare :
1. Accédez au projet `lc-resine`
2. Allez dans **Deployments**
3. Trouvez le déploiement souhaité
4. Cliquez sur **Rollback to this deployment**

Via CLI :
```bash
# Lister les déploiements
npx wrangler pages deployment list --project-name lc-resine

# Promouvoir un déploiement spécifique
npx wrangler pages deployment promote [DEPLOYMENT_ID] \
  --project-name lc-resine
```

### Logs et Monitoring

```bash
# Voir les logs en temps réel (via Dashboard)
# https://dash.cloudflare.com/pages/view/lc-resine

# Voir les analytics
# https://dash.cloudflare.com/pages/view/lc-resine/analytics
```

### Performance

Cloudflare Pages offre automatiquement :
- ✅ CDN global
- ✅ HTTPS automatique
- ✅ Compression Brotli/Gzip
- ✅ HTTP/2 et HTTP/3
- ✅ Cache intelligent

---

## Déploiements Multiples

### Production vs Preview

```bash
# Déploiement en production (branche main)
git checkout main
npm run deploy:prod

# Déploiement preview (autre branche)
git checkout feature/nouvelle-fonctionnalite
npx wrangler pages deploy dist --project-name lc-resine --branch feature
```

Chaque branche obtient son propre URL preview :
- `https://feature-nouvelle-fonctionnalite.lc-resine.pages.dev`

---

## Intégration Continue (CI/CD)

### GitHub Actions (Optionnel)

Créer `.github/workflows/deploy.yml` :

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          command: pages deploy dist --project-name=lc-resine
```

Configuration des secrets GitHub :
1. Allez dans **Settings** > **Secrets and variables** > **Actions**
2. Ajoutez :
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`

---

## Dépannage

### Erreur : "Project not found"

```bash
# Vérifier les projets existants
npx wrangler pages project list

# Recréer le projet si nécessaire
npx wrangler pages project create lc-resine \
  --production-branch main
```

### Erreur : "Build failed"

```bash
# Nettoyer et reconstruire
rm -rf dist node_modules
npm install
npm run build
```

### Erreur : "Authentication required"

```bash
# Re-authentifier
wrangler logout
wrangler login
```

### Problème de Cache

```bash
# Purger le cache Cloudflare
npx wrangler pages deployment tail --project-name lc-resine
```

Via Dashboard :
1. Allez dans **Caching** > **Configuration**
2. Cliquez sur **Purge Everything**

---

## Checklist Pré-Déploiement

Avant le déploiement en production, vérifiez :

- [ ] ✅ Build réussi localement (`npm run build`)
- [ ] ✅ Tests manuels sur toutes les pages
- [ ] ✅ Informations de contact mises à jour
- [ ] ✅ Mentions légales complétées
- [ ] ✅ Photos de réalisations ajoutées
- [ ] ✅ Logo L&C Résine intégré
- [ ] ✅ Meta descriptions SEO optimisées
- [ ] ✅ Formulaires de contact testés
- [ ] ✅ Responsive design vérifié
- [ ] ✅ Performance testée (Lighthouse)
- [ ] ✅ Commit git créé
- [ ] ✅ Sauvegarde effectuée

---

## Support

### Ressources Officielles
- [Documentation Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [Documentation Wrangler](https://developers.cloudflare.com/workers/wrangler/)
- [Documentation Hono](https://hono.dev/)

### Communauté
- [Cloudflare Community](https://community.cloudflare.com/)
- [Discord Cloudflare](https://discord.gg/cloudflaredev)

---

## Coûts

### Cloudflare Pages - Plan Gratuit
- ✅ 500 builds par mois
- ✅ Bande passante illimitée
- ✅ 100 domaines personnalisés
- ✅ 1 build concurrent

### Plan Pro (20$/mois)
- ✅ 5000 builds par mois
- ✅ 5 builds concurrents
- ✅ Builds plus rapides

Pour L&C Résine, le **plan gratuit est largement suffisant**.

---

**Dernière mise à jour** : 2025-11-19  
**Version du guide** : 1.0  
**Contact support** : [Votre contact]
