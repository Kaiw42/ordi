# 📦 Guide de Déploiement

## Déploiement en Site Web Statique

Ce système fonctionne comme un **site web statique** - aucun serveur backend n'est requis !

### Option 1 : Utilisation Locale (Sans Serveur)

1. **Télécharger tous les fichiers** du dossier `public/`
2. **Ouvrir `index.html`** directement dans votre navigateur
3. C'est tout ! Le système fonctionne immédiatement

**Note** : Pour que la communication fonctionne entre les onglets, ils doivent être ouverts depuis la même origine (même chemin de fichier).

### Option 2 : Serveur Web Local Simple

#### Avec Python (recommandé pour test rapide)
```bash
cd public
python -m http.server 8000
```
Puis ouvrir : `http://localhost:8000`

#### Avec Node.js (http-server)
```bash
npm install -g http-server
cd public
http-server -p 8000
```

#### Avec PHP
```bash
cd public
php -S localhost:8000
```

### Option 3 : Hébergement en Ligne

#### GitHub Pages (Gratuit)
1. Créer un dépôt GitHub
2. Copier tous les fichiers du dossier `public/` à la racine du dépôt
3. Aller dans Settings → Pages
4. Sélectionner la branche `main` et le dossier `/ (root)`
5. Votre site est accessible sur : `https://votre-username.github.io/nom-du-repo/`

#### Netlify (Gratuit, Recommandé)
1. Créer un compte sur [netlify.com](https://netlify.com)
2. Glisser-déposer le dossier `public/` sur la page Netlify
3. Votre site est en ligne immédiatement !
4. URL fournie : `https://votre-site.netlify.app`

#### Vercel (Gratuit)
1. Installer Vercel CLI : `npm i -g vercel`
2. Dans le dossier `public/` : `vercel`
3. Suivre les instructions
4. Votre site est déployé !

#### Replit (Gratuit)
1. Créer un nouveau projet "Static Site"
2. Copier tous les fichiers du dossier `public/`
3. Cliquer sur "Run"
4. Utiliser l'URL fournie par Replit

### Option 4 : Serveur Web Traditionnel

#### Apache
1. Copier le dossier `public/` dans `/var/www/html/` (Linux) ou `htdocs` (Windows)
2. Accéder via `http://localhost/` ou votre domaine

#### Nginx
1. Copier le dossier `public/` dans `/usr/share/nginx/html/`
2. Configurer Nginx pour servir les fichiers statiques
3. Accéder via `http://localhost/` ou votre domaine

## Configuration pour Multi-Ordinateurs

Si vous avez besoin que les élèves se connectent depuis différents ordinateurs sur le réseau, vous avez deux options :

### Option A : Utiliser le Serveur Node.js

1. Installer Node.js sur un ordinateur du réseau
2. Lancer le serveur :
```bash
npm install
npm start
```
3. Accéder via l'IP du serveur : `http://192.168.x.x:3000`

### Option B : Serveur Web avec CORS

Si vous utilisez un serveur web statique, assurez-vous que CORS est activé pour permettre la communication entre différents navigateurs.

## Variables d'Environnement (Serveur Node.js uniquement)

Si vous utilisez le serveur Node.js, vous pouvez définir :
- `PORT` : Port d'écoute (défaut : 3000)

Exemple :
```bash
PORT=8080 npm start
```

## Vérification du Déploiement

1. Ouvrir `index.html` (ou votre URL de déploiement)
2. Cliquer sur "Accès Professeur"
3. Ouvrir un nouvel onglet avec "Accès Élève"
4. Se connecter avec un poste
5. Vérifier que le professeur voit l'élève connecté

## Dépannage

**Les fichiers ne se chargent pas ?**
- Vérifier que tous les fichiers sont présents dans le dossier `public/`
- Vérifier les chemins relatifs dans les fichiers HTML

**La communication ne fonctionne pas ?**
- Vérifier que les onglets sont sur la même origine (même URL)
- Vérifier la console du navigateur (F12) pour les erreurs
- Vérifier que BroadcastChannel est supporté (navigateur moderne)

**Les données ne persistent pas ?**
- Vérifier que LocalStorage est activé dans le navigateur
- Vérifier les permissions du navigateur

## Sécurité en Production

Pour un déploiement en production :
1. Utiliser HTTPS (obligatoire pour certaines fonctionnalités)
2. Configurer CORS correctement
3. Ajouter une authentification pour le professeur
4. Limiter l'accès par IP si nécessaire

