# Documentation de l'API REST – Gestion de bibliothèque

## 1. Présentation

L'API REST de gestion de bibliothèque est développée avec Laravel. Elle permet de gérer les livres à travers des requêtes HTTP et des réponses au format JSON.

**URL de base :** `http://127.0.0.1:8000/api`

## 2. Liste des routes disponibles

| Méthode HTTP | URL | Description |
|---|---|---|
| GET | `/livres` | Récupérer tous les livres |
| GET | `/livres/{id}` | Récupérer un livre par son ID |
| POST | `/livres` | Ajouter un nouveau livre |
| PUT | `/livres/{id}` | Modifier toutes les informations d'un livre |
| PATCH | `/livres/{id}` | Modifier partiellement un livre |
| DELETE | `/livres/{id}` | Supprimer un livre |

## 3. Données d'un livre

Les champs utilisés sont :

- `titre` : titre du livre.
- `auteur` : auteur du livre.
- `prix` : prix du livre.
- `quantite` : quantité disponible.

## 4. Exemple de requête POST

**URL :** `POST /api/livres`

**Corps JSON :**

```json
{
    "titre": "L'Etranger",
    "auteur": "Albert Camus",
    "prix": 55,
    "quantite": 8
}
```

**Réponse attendue :** statut HTTP 201 Created avec un message de confirmation et les données du livre créé.

## 5. Validation des données

L'API vérifie les données avant leur enregistrement :

- Le titre est obligatoire et limité à 255 caractères.
- L'auteur est obligatoire et limité à 150 caractères.
- Le prix doit être numérique et supérieur ou égal à zéro.
- La quantité doit être un entier positif ou égal à zéro.

En cas d'erreur de validation, l'API retourne le statut HTTP 422.

## 6. Codes de réponse HTTP

| Code | Signification |
|---|---|
| 200 | Opération réussie |
| 201 | Livre créé avec succès |
| 404 | Livre introuvable |
| 422 | Erreur de validation |

## 7. Tests

Les différentes routes de l'API ont été testées avec Postman afin de vérifier la consultation, l'ajout, la modification et la suppression des livres.

Les résultats ont également été vérifiés dans la base de données MariaDB.