# TP8 – Gestion d'une bibliothèque

## 1. Présentation du projet
Ce projet consiste à développer une application web de gestion d'une bibliothèque à l'aide de Laravel et d'une interface HTML, Bootstrap et JavaScript.

L'application permet de consulter, ajouter, modifier et supprimer des livres.

2. Organisation du projet

Le projet est organisé en deux dossiers :

backend/ : contient l'API REST développée avec Laravel.

frontend/ : contient l'interface web développée avec HTML, Bootstrap et JavaScript.

3. Technologies utilisées

Laravel et PHP

MariaDB

HTML et Bootstrap

JavaScript et Fetch API

Git et GitHub

Postman

4. Installation du backend

Ouvrir un terminal dans le dossier backend.

Installer les dépendances :

composer install

Copier le fichier .env.example et le renommer en .env.

Configurer la connexion à la base de données MariaDB dans le fichier .env :

DB_DATABASE=bibliotheque

DB_USERNAME=root

DB_PASSWORD=

Générer la clé de l'application :

php artisan key:generate

Exécuter les migrations :

php artisan migrate

Démarrer le serveur Laravel :

php artisan serve

L'API sera accessible à l'adresse :

http://127.0.0.1:8000

5. Lancement du frontend

Ouvrir le dossier frontend.

Ouvrir le fichier index.html avec l'extension Live Server de Visual Studio Code.

L'interface communique avec l'API Laravel pour afficher et gérer les livres.

6. Fonctionnalités principales

Afficher la liste des livres.

Consulter les données des livres.

Ajouter un nouveau livre.

Modifier les informations d'un livre.

Supprimer un livre.

Vérifier et afficher les erreurs de validation.

7. Tests

Les fonctionnalités de l'API REST ont été testées avec Postman. Les opérations effectuées depuis l'interface ont également été vérifiées dans la base de données MariaDB
