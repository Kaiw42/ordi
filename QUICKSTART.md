# 🚀 Guide de Démarrage Rapide - Site Web Statique

## Utilisation Ultra-Simple (Recommandé)

### Étape 1 : Ouvrir les fichiers
1. Ouvrir `public/index.html` dans votre navigateur
2. C'est tout ! Le système fonctionne immédiatement

### Étape 2 : Tester le système
1. **Ouvrir deux onglets** dans votre navigateur :
   - Premier onglet : `public/teacher.html` (interface professeur)
   - Deuxième onglet : `public/student.html` (interface élève)

2. **Sur l'interface élève** :
   - Sélectionner "Poste 1"
   - Entrer un nom (ex: "Test Élève")
   - Cliquer sur "Se connecter"

3. **Sur l'interface professeur** :
   - Vous devriez voir le poste 1 apparaître comme "Connecté"
   - Tester les fonctionnalités : verrouiller, envoyer un message, voir l'écran

## ⚠️ Important

**Pour que la communication fonctionne** :
- Les deux onglets doivent être ouverts sur la **même origine** (même URL)
- Exemple : `file:///C:/Users/.../public/teacher.html` et `file:///C:/Users/.../public/student.html`
- Ou : `http://localhost/teacher.html` et `http://localhost/student.html`

## 🌐 Déploiement sur un Hébergeur Web

### GitHub Pages
1. Créer un dépôt GitHub
2. Copier tous les fichiers du dossier `public/` à la racine
3. Activer GitHub Pages dans les paramètres
4. Accéder via `https://votre-username.github.io/nom-du-repo/`

### Netlify
1. Créer un compte sur netlify.com
2. Glisser-déposer le dossier `public/`
3. Votre site est en ligne !

### Replit
1. Créer un nouveau projet "Static Site"
2. Copier tous les fichiers du dossier `public/`
3. Cliquer sur "Run"
4. Utiliser l'URL fournie par Replit

## Fonctionnalités à Tester

### Interface Professeur
- ✅ Voir tous les postes dans la grille
- ✅ Voir l'écran d'un élève (bouton "👁️ Voir écran")
- ✅ Verrouiller/déverrouiller un poste
- ✅ Envoyer un message à un élève
- ✅ Lancer une application sur tous les postes
- ✅ Envoyer un message global

### Interface Élève
- ✅ Se connecter avec un poste et un nom
- ✅ Voir le bureau Linux simulé
- ✅ Ouvrir des applications (LibreOffice, Navigateur, etc.)
- ✅ Recevoir des messages du professeur
- ✅ Réagir au verrouillage/déverrouillage

## Dépannage

**Les élèves ne s'affichent pas ?**
- Vérifier que les deux onglets sont sur la même origine
- Vérifier la console du navigateur (F12) pour les erreurs
- Vider le cache et recharger la page

**Les messages ne passent pas ?**
- Vérifier que BroadcastChannel est supporté (navigateur moderne)
- Vérifier la console du navigateur (F12)
- Essayer de fermer et rouvrir les onglets

**Les données ne se synchronisent pas ?**
- Vider le LocalStorage : Ouvrir la console (F12) → Application → Local Storage → Supprimer
- Recharger les pages

## Compatibilité

- ✅ Chrome/Edge : Parfait
- ✅ Firefox : Parfait
- ✅ Safari : Compatible (iOS 12.2+)
- ❌ Internet Explorer : Non compatible
