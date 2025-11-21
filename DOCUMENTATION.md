# 📚 L&C Résine - Documentation Complète

## 🌐 Informations du Site

### URLs
- **Production** : https://www.lc-resine.fr
- **Sans www** : https://lc-resine.fr (redirige vers www automatiquement)
- **Email contact** : secretariat@lc-resine.fr

### Localisation
- **Adresse** : 9 Rue des Payssots, 82700 Finhan
- **Téléphone** : 06 69 98 01 69

---

## 🚀 Technologies Utilisées

- **Framework Backend** : Hono v4.10.6
- **Hébergement** : Cloudflare Pages
- **DNS** : Cloudflare
- **Build Tool** : Vite v6.4.1
- **Emails** : Resend API (3000 emails/mois gratuits)
- **Process Manager** : PM2 (développement local)
- **Langage** : TypeScript / JSX

---

## 📁 Structure du Projet

```
webapp/
├── src/
│   ├── index.tsx          # Application principale (1666 lignes)
│   └── renderer.tsx       # Layout HTML avec meta tags SEO
├── public/
│   ├── static/
│   │   ├── style.css      # CSS complet (2269 lignes)
│   │   ├── app.js         # JavaScript interactions
│   │   └── images/        # Images optimisées
│   ├── sitemap.xml        # Sitemap SEO
│   └── robots.txt         # Robots.txt SEO
├── .git/                  # Historique git (68 commits)
├── .dev.vars              # Variables d'environnement locales
├── wrangler.jsonc         # Configuration Cloudflare
├── package.json           # Dependencies et scripts
└── ecosystem.config.cjs   # Configuration PM2
```

---

## 🔑 Variables d'Environnement

### Production (Cloudflare Pages - Configurées via Secrets)
```bash
RESEND_API_KEY=re_e3TiY79G_KyGMxM4aBjWdVvJ4JmDAvudp
```

### Local (.dev.vars)
```bash
RESEND_API_KEY=re_e3TiY79G_KyGMxM4aBjWdVvJ4JmDAvudp
```

---

## 📄 Pages du Site (14 pages)

### Pages Professionnels
1. `/professionnels` - Accueil Professionnels
2. `/professionnels/prestations` - Prestations industrielles
3. `/professionnels/realisations` - Réalisations pros (bassin Aludium)
4. `/professionnels/process` - Process et normes
5. `/professionnels/contact` - Contact Professionnels

### Pages Particuliers
6. `/particuliers` - Accueil Particuliers
7. `/particuliers/revetements` - Revêtements décoratifs
8. `/particuliers/moquette-pierre` - Moquette de pierre
9. `/particuliers/realisations` - Réalisations particuliers
10. `/particuliers/entretien` - Guide d'entretien
11. `/particuliers/contact` - Contact Particuliers

### Pages Légales
12. `/mentions-legales` - Mentions légales
13. `/cgv` - Conditions générales de vente
14. `/` - Page d'accueil split (Particuliers/Professionnels)

---

## 🛠️ Commandes Utiles

### Développement Local
```bash
# Installer les dépendances
npm install

# Build le projet
npm run build

# Démarrer avec PM2
pm2 start ecosystem.config.cjs

# Tester le serveur
curl http://localhost:3000

# Voir les logs
pm2 logs --nostream

# Redémarrer
fuser -k 3000/tcp 2>/dev/null || true
npm run build
pm2 restart webapp
```

### Déploiement
```bash
# Build
npm run build

# Déployer sur Cloudflare Pages
npx wrangler pages deploy dist --project-name lc-resine

# Gérer les secrets
npx wrangler pages secret put RESEND_API_KEY --project-name lc-resine
npx wrangler pages secret list --project-name lc-resine
```

### Git
```bash
# Status
git status

# Commit
git add .
git commit -m "Description"

# Push vers GitHub (après setup_github_environment)
git push origin main
```

---

## 📧 Configuration des Emails

### Service : Resend
- **Dashboard** : https://resend.com
- **Clé API** : re_e3TiY79G_KyGMxM4aBjWdVvJ4JmDAvudp
- **Domaine vérifié** : lc-resine.fr
- **From** : noreply@lc-resine.fr
- **To** : secretariat@lc-resine.fr

### Formulaires
- **Contact Particuliers** : `/api/contact/particuliers`
- **Contact Professionnels** : `/api/contact/professionnels`

---

## 🔍 SEO Configuration

### Meta Tags
- ✅ Title, Description, Keywords optimisés
- ✅ Open Graph (Facebook, LinkedIn)
- ✅ Twitter Cards
- ✅ Géolocalisation (Finhan, 82)
- ✅ Canonical URLs

### Fichiers SEO
- **Sitemap** : https://www.lc-resine.fr/sitemap.xml
- **Robots.txt** : https://www.lc-resine.fr/robots.txt

### Google Search Console
- **Propriété** : www.lc-resine.fr
- **Sitemap soumis** : sitemap.xml
- **Indexation** : 3-7 jours (normal)

### Mots-clés ciblés
- L&C Résine, LC Résine, lc resine
- Sol résine, résine époxy
- Moquette de pierre
- Sol industriel, sol garage
- Revêtement sol résine
- Finhan, Tarn-et-Garonne, France

---

## 📱 Optimisations Mobile

### Breakpoints
- Desktop : 1024px+
- Tablet : 768px - 1023px
- Mobile : 767px et moins
- Small Mobile : 480px et moins

### Fonctionnalités Mobile
- ✅ Header sticky
- ✅ Menu hamburger
- ✅ Touch-friendly (min 48px)
- ✅ Formulaires 16px (évite zoom iOS)
- ✅ Scroll optimisé iOS
- ✅ Support WebView (App Google, Facebook)

---

## 🎨 Images Optimisées

### Réductions de taille
- **Moquette de pierre** : 13 MB → 228 KB (98% réduction)
- **Bassin Aludium** : Photos réelles professionnelles
- **Garage** : 3 images sol résine

### Formats
- JPG optimisés
- Alt tags pour SEO
- Lazy loading

---

## 🌐 DNS & Domaine

### Configuration Cloudflare DNS
```
Type: CNAME
Name: www
Target: lc-resine.pages.dev
Proxy: Proxied (nuage orange)

Type: CNAME
Name: @
Target: lc-resine.pages.dev
Proxy: Proxied (nuage orange)
```

### Redirection
- `lc-resine.fr` → `www.lc-resine.fr` (301 permanent)
- Configurée dans le code Hono (middleware)

### Nameservers
- Transférés vers Cloudflare
- Protection DDoS active
- CDN global activé

---

## 📊 Statistiques Projet

- **Commits Git** : 68
- **Lignes de code** :
  - index.tsx : 1,666 lignes
  - style.css : 2,269 lignes
  - app.js : 351 lignes
- **Taille compilée** : 264.17 KB
- **Pages** : 14
- **Images** : 20+ (optimisées)
- **Formulaires** : 2 (avec envoi email)

---

## 🔐 Sécurité

### HTTPS
- ✅ Certificat SSL automatique (Cloudflare)
- ✅ Force HTTPS activé
- ✅ HSTS préchargé

### Tokens & Secrets
- ✅ .dev.vars dans .gitignore
- ✅ Secrets Cloudflare chiffrés
- ✅ Tokens jamais exposés côté client

### CORS
- ✅ Configuré pour /api/* routes
- ✅ Origine restreinte en production

---

## 🐛 Dépannage

### Le site ne charge pas
1. Vérifier Cloudflare Pages : https://dash.cloudflare.com
2. Vérifier DNS : `nslookup www.lc-resine.fr`
3. Tester URL Cloudflare directe

### Les emails ne partent pas
1. Vérifier secret : `npx wrangler pages secret list --project-name lc-resine`
2. Vérifier domaine vérifié sur Resend
3. Check logs console navigateur

### Le sitemap ne fonctionne pas
1. Tester : https://www.lc-resine.fr/sitemap.xml
2. Devrait retourner XML (pas 404)
3. Si 404 : rebuild + redeploy

### Mobile ne fonctionne pas bien
1. Vider cache navigateur
2. Tester en navigation privée
3. Vérifier viewport meta tag

---

## 📞 Support & Maintenance

### Cloudflare
- **Dashboard** : https://dash.cloudflare.com
- **Account ID** : 33684bb2e3957ab0840cf7a117c2be98
- **Project** : lc-resine

### Resend
- **Dashboard** : https://resend.com/domains
- **API Key** : Configuré dans Cloudflare Secrets

### GitHub (si configuré)
- **Setup** : Appeler `setup_github_environment` avant toute opération
- **Push** : `git push origin main`

---

## 🎯 Prochaines Améliorations Possibles

### Court terme
- [ ] Google Analytics
- [ ] Google My Business (en attente validation)
- [ ] Blog / Actualités
- [ ] Avis clients automatisés

### Moyen terme
- [ ] Espace client
- [ ] Devis en ligne automatique
- [ ] Chat en direct
- [ ] Newsletter

### Long terme
- [ ] API pour partenaires
- [ ] Application mobile
- [ ] Configurateur 3D

---

## 📦 Sauvegarde du Projet

**Backup complet disponible** :
- URL : https://www.genspark.ai/api/files/s/0AX09SIk
- Date : 21 novembre 2025
- Taille : 44.7 MB
- Contient : Code complet + git history + images

**Pour restaurer** :
1. Télécharger l'archive
2. Extraire : `tar -xzf lc-resine-complete-2025-11-21.tar.gz`
3. Installer : `npm install`
4. Build : `npm run build`

---

## ✅ Checklist Production

- [x] Site déployé sur Cloudflare Pages
- [x] Domaine lc-resine.fr configuré
- [x] Redirection www active
- [x] SSL/HTTPS activé
- [x] Emails Resend fonctionnels
- [x] SEO optimisé (meta tags, sitemap, robots.txt)
- [x] Mobile responsive
- [x] Formulaires de contact opérationnels
- [x] Images optimisées
- [x] Git repository configuré
- [x] Documentation complète

---

## 📅 Timeline SEO

- **21 nov 2025** : Déploiement + soumission Google
- **23-24 nov** : Google crawle le site
- **25-27 nov** : Premières pages indexées
- **Fin nov** : Apparition sur "L&C Résine"
- **Déc-Jan** : Positionnement mots-clés métier

---

## 🎉 Le site est 100% opérationnel !

Tout est configuré, testé et prêt pour la production. Le référencement prendra quelques jours à se mettre en place naturellement.

**Dernière mise à jour** : 21 novembre 2025
**Version** : 1.0.0 - Production Ready
**Commits** : 68
