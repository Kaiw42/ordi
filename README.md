# 🎓 Système de Gestion de Classe - CDI

Système de supervision centralisée pour 12 postes élèves basés sur Edubuntu/Ubuntu, avec interface graphique conviviale accessible via navigateur web.

## 🌐 Site Web Statique

**Ce système fonctionne comme un site web statique** - aucun serveur Node.js n'est requis ! Il utilise les APIs web natives (BroadcastChannel et LocalStorage) pour la communication entre les onglets.

## 📋 Fonctionnalités

### Pour l'enseignant
- **Authentification sécurisée** : Accès protégé par mot de passe
- **Vue d'ensemble** : Visualisation de tous les postes élèves en temps réel
- **Surveillance en temps réel** : Voir l'écran de chaque élève avec captures d'écran réelles
- **Contrôle** : Verrouiller ou déverrouiller l'écran d'un élève individuellement ou tous en même temps
- **Gestion des connexions** : Déconnecter un élève à distance
- **Communication** : Envoyer des messages rapides aux élèves (individuel ou global)
- **Gestion d'applications** : Lancer des applications sur tous les postes simultanément
- **Interface intuitive** : Panneau de supervision moderne avec icônes pour chaque poste

### Pour les élèves
- **Authentification sécurisée** : Connexion avec identifiant et mot de passe
- **Bureau Linux complet** : Interface simulant un environnement Edubuntu/Ubuntu
- **Applications éducatives** : Accès à LibreOffice, navigateur web, calculatrice, terminal, GeoGebra, GIMP
- **Déconnexion** : Possibilité de se déconnecter à tout moment
- **Notifications** : Réception de messages du professeur
- **Surveillance** : L'écran est partagé en temps réel avec le professeur
- **Sessions enregistrées** : Toutes les sessions sont automatiquement enregistrées

## 🚀 Utilisation Simple

### Méthode 1 : Ouvrir directement dans le navigateur

1. **Télécharger tous les fichiers** du dossier `public/`
2. **Ouvrir `index.html`** dans votre navigateur
3. C'est tout ! Le système fonctionne immédiatement

### Méthode 2 : Héberger sur un serveur web

Vous pouvez héberger les fichiers sur n'importe quel hébergeur de sites statiques :
- **GitHub Pages** : Gratuit et simple
- **Netlify** : Déploiement automatique
- **Vercel** : Rapide et gratuit
- **Replit** : Ouvrir comme site statique
- **N'importe quel serveur web** : Apache, Nginx, etc.

### Méthode 3 : Utiliser avec un serveur local (optionnel)

Si vous préférez utiliser le serveur Node.js (pour des fonctionnalités avancées) :

```bash
npm install
npm start
```

Puis accéder à `http://localhost:3000`

## 📖 Guide d'utilisation

### Connexion

1. **Pour le professeur** :
   - Ouvrir `teacher.html` dans un onglet du navigateur
   - Entrer le mot de passe (par défaut : `prof123`)
   - Le panneau de supervision s'affiche
   - **Pour changer le mot de passe** : Voir `CONFIG.md`

2. **Pour un élève** :
   - Ouvrir `student.html` dans un autre onglet (ou un autre navigateur)
   - Sélectionner son poste (1 à 12)
   - Entrer son **identifiant** (fourni par le professeur)
   - Entrer son **mot de passe** (fourni par le professeur)
   - Cliquer sur "Se connecter"
   - **Note** : Les comptes élèves doivent être créés par le professeur (voir `ACCOUNTS.md`)

**Important** : Pour que la communication fonctionne, tous les onglets doivent être ouverts sur la **même origine** (même protocole, domaine et port).

### Fonctionnalités du professeur

#### Voir l'écran d'un élève
- Cliquer sur le bouton "👁️ Voir écran" sur la carte du poste
- Une fenêtre modale s'ouvre avec la vue en temps réel

#### Verrouiller/Déverrouiller un poste
- Cliquer sur "🔒 Verrouiller" ou "🔓 Déverrouiller" sur la carte du poste
- Ou utiliser les boutons "Verrouiller tous" / "Déverrouiller tous" dans la barre d'outils

#### Envoyer un message
- Cliquer sur "💬 Message" sur une carte de poste pour un message individuel
- Ou utiliser le champ "Message global" dans la barre d'outils pour envoyer à tous

#### Lancer une application
- Sélectionner une application dans le menu déroulant
- Cliquer sur "▶️ Lancer sur tous"
- L'application s'ouvrira sur tous les postes élèves connectés

#### Déconnecter un élève
- Cliquer sur "🚪 Déconnecter" sur la carte du poste
- L'élève sera déconnecté immédiatement

#### Gérer les comptes élèves
- Cliquer sur "👥 Gérer les comptes" dans la barre d'outils
- Créer, modifier ou supprimer des comptes élèves
- Voir `ACCOUNTS.md` pour plus de détails

#### Consulter l'historique des sessions
- Cliquer sur "📊 Historique sessions" dans la barre d'outils
- Voir toutes les sessions enregistrées avec leurs détails

#### Se déconnecter (professeur)
- Cliquer sur "🚪 Déconnexion" dans l'en-tête
- La session sera fermée

## 🔧 Configuration - Ajouter ou Retirer des Postes

### Modifier le nombre de postes

Le nombre de postes est défini dans le fichier `public/classroom-state.js`. Pour modifier :

1. **Ouvrir `public/classroom-state.js`**

2. **Localiser la section d'initialisation** (lignes 10-22 environ) :
```javascript
const defaultStations = [
  { id: 1, name: "Poste 1", student: null, locked: false, lastActivity: null },
  { id: 2, name: "Poste 2", student: null, locked: false, lastActivity: null },
  // ... autres postes
];
```

3. **Pour ajouter des postes** :
   - Ajouter une nouvelle ligne avec un `id` unique et un `name` descriptif
   - Exemple pour ajouter un 13ème poste :
```javascript
{ id: 13, name: "Poste 13", student: null, locked: false, lastActivity: null },
```

4. **Pour retirer des postes** :
   - Supprimer les lignes correspondantes du tableau

5. **Mettre à jour la liste déroulante dans `student.html`** :
   - Ouvrir `public/student.html`
   - Localiser l'élément `<select id="station-select">` (ligne ~17)
   - Ajouter ou retirer les options `<option>` correspondantes
   - Exemple :
```html
<option value="13">Poste 13</option>
```

6. **Vider le cache du navigateur** (ou supprimer les données LocalStorage) pour appliquer les changements

### Exemple : Réduire à 8 postes

Dans `classroom-state.js`, garder uniquement :
```javascript
const defaultStations = [
  { id: 1, name: "Poste 1", student: null, locked: false, lastActivity: null },
  { id: 2, name: "Poste 2", student: null, locked: false, lastActivity: null },
  { id: 3, name: "Poste 3", student: null, locked: false, lastActivity: null },
  { id: 4, name: "Poste 4", student: null, locked: false, lastActivity: null },
  { id: 5, name: "Poste 5", student: null, locked: false, lastActivity: null },
  { id: 6, name: "Poste 6", student: null, locked: false, lastActivity: null },
  { id: 7, name: "Poste 7", student: null, locked: false, lastActivity: null },
  { id: 8, name: "Poste 8", student: null, locked: false, lastActivity: null }
];
```

Et dans `student.html`, garder uniquement les options 1 à 8.

## 📁 Structure du Projet

```
.
├── public/                    # Fichiers du site web statique
│   ├── index.html            # Page d'accueil
│   ├── teacher.html          # Interface professeur
│   ├── student.html          # Interface élève
│   ├── styles.css            # Styles communs
│   ├── teacher.css           # Styles interface professeur
│   ├── student.css           # Styles interface élève
│   ├── config.js             # Configuration (mot de passe)
│   ├── classroom-state.js    # Gestion d'état centralisée
│   ├── websocket-bridge.js   # Pont de communication (non utilisé en mode statique)
│   ├── teacher.js            # Logique interface professeur
│   └── student.js            # Logique interface élève
├── server.js                 # Serveur Node.js (optionnel)
├── package.json              # Dépendances (optionnel)
├── README.md                 # Documentation principale
├── CONFIG.md                 # Guide de configuration
├── ACCOUNTS.md               # Guide de gestion des comptes élèves
└── QUICKSTART.md             # Guide de démarrage rapide
```

## 🛠️ Technologies Utilisées

- **HTML/CSS/JavaScript** : Interface utilisateur
- **BroadcastChannel API** : Communication entre onglets
- **LocalStorage** : Stockage des données des postes
- **Design moderne** : Interface scolaire et intuitive

## ⚠️ Notes Importantes

### Compatibilité Navigateur

- **Chrome/Edge** : ✅ Compatible
- **Firefox** : ✅ Compatible
- **Safari** : ✅ Compatible (iOS 12.2+)
- **Internet Explorer** : ❌ Non compatible

### Limitations du Mode Statique

- Les onglets doivent être ouverts sur la **même origine** (même URL)
- La communication fonctionne uniquement entre les onglets du même navigateur
- Les données sont stockées localement dans le navigateur
- Pour un usage multi-utilisateurs sur différents ordinateurs, utiliser le serveur Node.js

### Pour un Usage Multi-Ordinateurs

Si vous avez besoin que les élèves se connectent depuis différents ordinateurs, utilisez le serveur Node.js :

```bash
npm install
npm start
```

Puis accéder via l'URL du serveur (ex: `http://votre-serveur:3000`)

## 🔒 Sécurité

Pour un environnement de production, considérer :
- Authentification sécurisée pour le professeur
- Chiffrement HTTPS
- Validation des entrées utilisateur
- Limitation du nombre de connexions

## 📞 Support

Pour toute question ou problème :
1. Vérifier que tous les fichiers sont présents dans le dossier `public/`
2. Vérifier que vous utilisez un navigateur moderne
3. Vérifier la console du navigateur (F12) pour les erreurs
4. Vider le cache et les données LocalStorage si nécessaire

## 📄 Licence

MIT License - Libre d'utilisation pour usage éducatif.
