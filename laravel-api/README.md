# Laravel — Lab 13

API REST de produits avec Laravel 12. Le démarrage Docker et les paramètres de connexion se trouvent dans le [README du lab](../README.md).

Pour les tests locaux, installer les dépendances avec `composer install`, copier `.env.example` vers `.env`, générer la clé avec `php artisan key:generate` puis lancer `php artisan test` en renseignant les paramètres de la base de test. Swagger UI est accessible sur `/api/documentation` après `php artisan l5-swagger:generate`.
