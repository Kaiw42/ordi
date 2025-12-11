# ⚙️ Configuration du Système

## Mot de Passe Professeur

### Changer le Mot de Passe

Le mot de passe par défaut est `prof123`. Pour le changer :

1. **Ouvrir le fichier** `public/config.js`
2. **Modifier la ligne** :
```javascript
TEACHER_PASSWORD: 'prof123' // Remplacez 'prof123' par votre mot de passe
```
3. **Sauvegarder le fichier**

### Exemple

Pour définir le mot de passe `MonMotDePasse2024` :

```javascript
const CONFIG = {
    TEACHER_PASSWORD: 'MonMotDePasse2024'
};
```

### Sécurité

⚠️ **Important** :
- Utilisez un mot de passe fort (au moins 8 caractères, avec lettres, chiffres et caractères spéciaux)
- Ne partagez pas ce fichier publiquement si vous utilisez un mot de passe réel
- En production, considérez l'utilisation d'un système d'authentification plus sécurisé

### Réinitialisation

Si vous oubliez le mot de passe :
1. Ouvrir la console du navigateur (F12)
2. Taper : `localStorage.removeItem('teacher_authenticated')`
3. Recharger la page
4. Vous pourrez vous reconnecter avec le mot de passe défini dans `config.js`

## Autres Paramètres

### Nombre de Postes

Pour modifier le nombre de postes, voir `README.md` section "Configuration - Ajouter ou Retirer des Postes".

### Fréquence des Captures d'écran

Par défaut, les captures d'écran sont envoyées toutes les 2 secondes. Pour modifier cette fréquence :

1. Ouvrir `public/student.js`
2. Localiser la fonction `startScreenshotStream()`
3. Modifier la valeur dans `setInterval()` (en millisecondes)

Exemple pour capturer toutes les 5 secondes :
```javascript
screenshotInterval = setInterval(() => {
    if (currentStationId && !isLocked) {
        captureScreenshot();
    }
}, 5000); // 5000 millisecondes = 5 secondes
```

### Qualité des Captures d'écran

Pour modifier la qualité des captures :

1. Ouvrir `public/student.js`
2. Localiser la fonction `captureScreenshot()`
3. Modifier les paramètres :
   - `scale`: Taille de la capture (0.5 = 50%, 1.0 = 100%)
   - `toDataURL('image/jpeg', 0.7)`: Qualité JPEG (0.0 à 1.0)

Exemple pour une meilleure qualité :
```javascript
const canvas = await html2canvas(document.body, {
    scale: 1.0 // Taille complète
});
const imageData = canvas.toDataURL('image/jpeg', 0.9); // Qualité 90%
```

