# 👥 Système de Gestion des Comptes Élèves

## Vue d'ensemble

Le système permet aux professeurs de créer et gérer des comptes élèves avec identifiants et mots de passe. Toutes les sessions de connexion sont automatiquement enregistrées.

## Fonctionnalités

### Pour les Professeurs

#### Créer un compte élève
1. Cliquer sur "👥 Gérer les comptes" dans la barre d'outils
2. Cliquer sur "➕ Créer un compte"
3. Remplir le formulaire :
   - **Identifiant** : Nom d'utilisateur unique (ex: `dupont.jean`)
   - **Mot de passe** : Mot de passe pour l'élève
   - **Nom complet** : Nom et prénom de l'élève (ex: `Jean Dupont`)
4. Cliquer sur "Enregistrer"

#### Modifier un compte
1. Ouvrir la gestion des comptes
2. Cliquer sur "✏️ Modifier" sur le compte souhaité
3. Modifier les informations (le mot de passe est optionnel lors de la modification)
4. Cliquer sur "Enregistrer"

#### Supprimer un compte
1. Ouvrir la gestion des comptes
2. Cliquer sur "🗑️ Supprimer" sur le compte souhaité
3. Confirmer la suppression

#### Consulter l'historique des sessions
1. Cliquer sur "📊 Historique sessions" dans la barre d'outils
2. Voir toutes les sessions enregistrées avec :
   - Nom de l'élève et identifiant
   - Poste utilisé
   - Date et heure de début
   - Date et heure de fin (si terminée)
   - Durée de la session
   - Statut (En cours / Terminée)

### Pour les Élèves

#### Se connecter
1. Ouvrir `student.html`
2. Sélectionner un poste (1 à 12)
3. Entrer son **identifiant** (fourni par le professeur)
4. Entrer son **mot de passe** (fourni par le professeur)
5. Cliquer sur "Se connecter"

#### Se déconnecter
- Cliquer sur "🚪 Déconnexion" dans la barre supérieure
- La session sera automatiquement enregistrée avec sa durée

## Enregistrement des Sessions

Chaque fois qu'un élève se connecte :
- Une session est créée automatiquement
- La session est enregistrée avec :
  - L'identifiant du compte élève
  - Le poste utilisé
  - La date et l'heure de début

Lorsqu'un élève se déconnecte (ou est déconnecté par le professeur) :
- La session est terminée
- La date et l'heure de fin sont enregistrées
- La durée totale est calculée automatiquement

## Stockage des Données

Toutes les données sont stockées dans le navigateur via **LocalStorage** :
- **Comptes élèves** : `student_accounts`
- **Sessions** : `student_sessions`

⚠️ **Important** : Les données sont stockées localement dans le navigateur. Si vous supprimez les données du navigateur, tous les comptes et sessions seront perdus.

## Sécurité

### Mot de passe
- Les mots de passe sont stockés en clair dans LocalStorage
- ⚠️ **En production**, utilisez un système de hachage de mots de passe (bcrypt, etc.)
- Ne partagez pas les identifiants publiquement

### Recommandations
- Utilisez des identifiants uniques pour chaque élève
- Créez des mots de passe forts (au moins 6 caractères)
- Changez régulièrement les mots de passe si nécessaire
- En production, considérez l'utilisation d'un serveur backend avec base de données

## Exemples d'Utilisation

### Créer plusieurs comptes rapidement
1. Créer un compte pour chaque élève de la classe
2. Distribuer les identifiants et mots de passe aux élèves
3. Les élèves peuvent se connecter avec leurs identifiants

### Suivre l'activité des élèves
1. Consulter l'historique des sessions
2. Voir quels élèves se sont connectés et quand
3. Voir la durée d'utilisation de chaque poste

### Gérer les comptes
- Modifier les mots de passe si un élève l'oublie
- Supprimer les comptes des élèves qui ne sont plus dans la classe
- Créer de nouveaux comptes pour les nouveaux élèves

## Dépannage

**Un élève ne peut pas se connecter ?**
- Vérifier que le compte existe dans la gestion des comptes
- Vérifier que l'identifiant et le mot de passe sont corrects
- Vérifier que le poste n'est pas déjà occupé

**Les sessions ne s'enregistrent pas ?**
- Vérifier que LocalStorage est activé dans le navigateur
- Vérifier la console du navigateur (F12) pour les erreurs

**Perte de données ?**
- Les données sont stockées localement dans le navigateur
- Si vous supprimez les données du navigateur, tout sera perdu
- En production, considérez un système de sauvegarde automatique

