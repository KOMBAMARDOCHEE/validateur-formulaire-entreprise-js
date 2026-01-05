# Validateur de Formulaire d’Entreprise

##  Présentation du projet

Ce projet est un **Validateur de Formulaire d’Entreprise** développé en **JavaScript pur (Vanilla JS)**. Il illustre une implémentation claire, maintenable et professionnelle de la validation côté client, conforme aux bonnes pratiques attendues dans un contexte **entreprise** ou **recruteur**.

Le projet met en évidence :

* Une séparation propre des responsabilités (HTML / JavaScript)
* Une logique de validation lisible et extensible
* Une approche orientée expérience utilisateur (feedback immédiat)

---

##  Objectifs pédagogiques et professionnels

* Comprendre les bases de la validation de formulaires côté client
* Mettre en œuvre une logique de contrôle robuste et évolutive
* Démontrer une maîtrise des fondamentaux JavaScript recherchés par les recruteurs
* Servir de base à des formulaires plus complexes (authentification, inscription, back‑office, etc.)

---

## Structure du projet

```text
VALIDATEUR-FORMULAIRE-ENTREPRISE/
│
├── index.html   # Structure HTML du formulaire
├── app.js       # Logique de validation JavaScript
└── README.md    # Documentation du projet
```

---

##  Description fonctionnelle

Le formulaire permet à un utilisateur de :

* Saisir une adresse email
* Saisir un mot de passe
* Valider les informations via un bouton

### Règles de validation implémentées

* **Email** : doit contenir le caractère `@`
* **Mot de passe** : doit contenir **au minimum 8 caractères**

Un message explicite est affiché dynamiquement à l’utilisateur selon le résultat de la validation.

---

##  Détails techniques

### 1. index.html

* Définit la structure du formulaire
* Utilise des identifiants (`id`) pour l’interaction JavaScript
* Charge le script externe `app.js`

### 2. app.js

* Récupère dynamiquement les valeurs saisies
* Applique les règles de validation
* Met à jour le DOM sans rechargement de page

La fonction principale `validate()` est déclenchée via l’événement `onclick` du bouton.

---

## Installation et exécution

Aucune dépendance externe n’est requise.

### Étapes :

1. Cloner le dépôt ou copier les fichiers

```bash
git clone https://github.com/votre-utilisateur/validateur-formulaire-entreprise.git
```

2. Ouvrir le fichier `index.html` dans un navigateur moderne

3. Tester la validation en saisissant différentes valeurs

---

## 🧪 Exemples de scénarios

| Email saisi                           | Mot de passe  | Résultat                 |
| ------------------------------------- | ------------- | ------------------------ |
| testmail                              | 12345678      | Email invalide           |
| [test@mail.com](mailto:test@mail.com) | 1234          | Mot de passe trop faible |
| [test@mail.com](mailto:test@mail.com) | motdepasse123 | Formulaire valide        |

---

##  Bonnes pratiques respectées

* Code lisible et commentable
* Nommage explicite des variables
* Séparation HTML / JavaScript
* Aucune librairie inutile
* Compatible avec tous les navigateurs modernes

---

##  Axes d’amélioration (niveau entreprise)

Ce projet peut évoluer vers :

* Validation par expressions régulières (regex)
* Messages d’erreur stylisés (CSS)
* Validation en temps réel (`input`, `blur`)
* Ajout de confirmation de mot de passe
* Connexion à une API backend
* Sécurisation avancée (hashing, HTTPS, etc.)

---

##  Profil développeur

Ce projet démontre :

* Une maîtrise solide des fondamentaux JavaScript
* Une capacité à structurer un projet proprement
* Une approche professionnelle attendue d’un **développeur junior confirmé / intermédiaire**

Il constitue une excellente base pour un **portfolio GitHub orienté recrutement**.

---

##  Licence

Projet libre à usage pédagogique et professionnel.

---

**Auteur :** Développeur JavaScript
**Technologies :** HTML5, JavaScript (ES6)
**Niveau :** Professionnel / Recruteur
