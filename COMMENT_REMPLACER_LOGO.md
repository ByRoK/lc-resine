# 🎨 Comment Remplacer le Logo

## 📝 Situation Actuelle

Un **logo SVG temporaire** a été créé pour que le site fonctionne. C'est une version simplifiée qui affiche "L&C RÉSINE" en texte.

**Vous devez le remplacer par votre VRAI logo PNG/JPG !**

---

## 🚀 **Méthode 1 : Via GitHub (RECOMMANDÉE)**

### Étape 1 : Préparer votre logo
```
✅ Format : PNG avec fond transparent (recommandé)
✅ Alternative : JPG ou PNG avec fond blanc
✅ Dimensions : 400-500 pixels de largeur, hauteur proportionnelle
✅ Poids : Maximum 200 KB
✅ Nom du fichier : logo-lc-resine.png
```

### Étape 2 : Uploader sur GitHub

1. **Allez sur votre repository GitHub**
   - URL : https://github.com/[votre-username]/webapp

2. **Naviguez vers le dossier**
   - Cliquez sur `public`
   - Cliquez sur `static`
   - Cliquez sur `images`

3. **Uploadez votre logo**
   - Cliquez sur **"Add file"** → **"Upload files"**
   - Glissez-déposez votre fichier `logo-lc-resine.png`
   - **Important** : Le fichier DOIT s'appeler `logo-lc-resine.png`
   - Ajoutez un message : "Ajout du vrai logo L&C Résine"
   - Cliquez sur **"Commit changes"**

4. **Modifier le code pour utiliser PNG au lieu de SVG**

   Dans le même repository GitHub :
   
   a) **Fichier 1 : src/renderer.tsx**
   
   Allez dans `src/renderer.tsx` et cliquez sur l'icône ✏️ (Edit)
   
   **Ligne 13** - Changez :
   ```tsx
   <link rel="icon" type="image/svg+xml" href="/static/images/logo-lc-resine.svg" />
   ```
   En :
   ```tsx
   <link rel="icon" type="image/png" href="/static/images/logo-lc-resine.png" />
   ```
   
   **Ligne 26** - Changez :
   ```tsx
   <img src="/static/images/logo-lc-resine.svg" alt="L&C Résine" />
   ```
   En :
   ```tsx
   <img src="/static/images/logo-lc-resine.png" alt="L&C Résine" />
   ```
   
   **Ligne 76** - Changez :
   ```tsx
   <img src="/static/images/logo-lc-resine.svg" alt="L&C Résine" style="height: 80px; margin-bottom: 1rem;" />
   ```
   En :
   ```tsx
   <img src="/static/images/logo-lc-resine.png" alt="L&C Résine" style="height: 80px; margin-bottom: 1rem;" />
   ```
   
   Commit ces changements : "Utilisation du logo PNG au lieu de SVG"

5. **Redéploiement automatique**
   - Si vous avez connecté GitHub à Cloudflare Pages, le site se redéploie automatiquement
   - Sinon, suivez la Méthode 3 ci-dessous

---

## 💻 **Méthode 2 : Via Ligne de Commande (TECHNIQUE)**

Si vous avez accès au terminal :

```bash
# 1. Allez dans le dossier images
cd /home/user/webapp/public/static/images/

# 2. Supprimez l'ancien logo
rm logo-lc-resine.png logo-lc-resine.svg

# 3. Copiez votre nouveau logo (remplacez le chemin)
cp /chemin/vers/votre/logo.png logo-lc-resine.png

# 4. Vérifiez que le fichier existe
ls -lh logo-lc-resine.png

# 5. Modifiez renderer.tsx pour utiliser .png
cd /home/user/webapp/src/
nano renderer.tsx
# Changez toutes les références .svg en .png

# 6. Rebuild
cd /home/user/webapp
npm run build
pm2 restart lc-resine

# 7. Commit
git add .
git commit -m "Remplacement par le vrai logo L&C Résine"
git push origin main
```

---

## 🌐 **Méthode 3 : Après Déploiement Cloudflare**

Une fois votre site déployé sur Cloudflare Pages :

### Via l'Interface GitHub + Cloudflare

1. **Uploadez le logo sur GitHub** (comme Méthode 1)
2. **Cloudflare détecte le changement** automatiquement
3. **Redéploiement automatique** en 2-3 minutes
4. **Vérifiez le nouveau logo** sur votre site

### Via Wrangler CLI

```bash
# 1. Placez votre logo
cp votre-logo.png /home/user/webapp/public/static/images/logo-lc-resine.png

# 2. Modifiez renderer.tsx (changez .svg en .png)

# 3. Build
cd /home/user/webapp
npm run build

# 4. Déployez
wrangler pages deploy dist --project-name lc-resine
```

---

## 📧 **Méthode 4 : M'envoyer le Logo**

Si vous avez des difficultés, vous pouvez :

1. **Uploader votre logo sur un service**
   - Imgur : https://imgur.com/upload
   - Google Drive (lien public)
   - Dropbox (lien public)
   - WeTransfer

2. **Me donner le lien** et je le télécharge pour vous

3. **Je modifie les fichiers** et je commit

---

## 🔍 **Vérification**

Après avoir remplacé le logo, vérifiez :

- ✅ Logo visible dans le **header** (en haut de page)
- ✅ Logo visible dans le **footer** (en bas de page)
- ✅ **Favicon** (icône onglet navigateur) mis à jour
- ✅ Logo **responsive** sur mobile
- ✅ Logo **net** (pas flou)

---

## 🎯 **Résumé Rapide**

### Pour GitHub :
```
1. Préparez logo-lc-resine.png (max 200 KB)
2. GitHub → public/static/images/ → Upload
3. Modifiez src/renderer.tsx (changez .svg en .png)
4. Commit → Redéploiement auto
```

### Pour Terminal :
```bash
cp votre-logo.png /home/user/webapp/public/static/images/logo-lc-resine.png
# Modifiez renderer.tsx
npm run build && pm2 restart lc-resine
git add . && git commit -m "Vrai logo" && git push
```

---

## 🆘 **Problèmes Fréquents**

### "Le logo ne s'affiche pas"
```
✅ Vérifiez le nom : logo-lc-resine.png (exactement)
✅ Vérifiez le chemin : /public/static/images/
✅ Vérifiez que renderer.tsx utilise .png et non .svg
✅ Rebuild : npm run build
✅ Clear cache navigateur : Ctrl+Shift+R
```

### "Le logo est flou"
```
✅ Utilisez une image haute résolution (400-600px largeur)
✅ Format PNG recommandé pour netteté
✅ Exportez avec qualité maximale
```

### "Le logo est trop grand/petit"
```
CSS déjà configuré dans style.css :
- Header : height: 60px
- Footer : height: 80px

Pour modifier, éditez /public/static/style.css ligne 125-126
```

---

## 📞 **Besoin d'Aide ?**

Si vous bloquez, envoyez-moi simplement :
1. Un lien vers votre logo (Imgur, Drive, etc.)
2. Je le télécharge et l'intègre pour vous
3. Je commit et push les changements

---

**Date de création** : 20 novembre 2024  
**Status** : Logo SVG temporaire → À remplacer par PNG
