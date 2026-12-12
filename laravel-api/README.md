# LAB 8 - Laravel Products API

## Installation

1. Install PHP 8.4 with `winget install --id PHP.PHP.8.4 -e`, or use an existing PHP 8.2+ install with Laravel 12.
2. If PHP has no configuration file, copy `php.ini-development` to `php.ini` in the PHP folder. Set `extension_dir = "ext"` and enable `openssl`, `zip`, `fileinfo`, `mbstring`, `pdo_mysql`, `mysqli`, `intl` and `curl`. Enable `pdo_sqlite` and `sqlite3` for the test suite. Check the active file with `php --ini`.
3. Install Composer and run `composer diagnose`.
4. Start MySQL and run the following SQL.

```sql
CREATE DATABASE IF NOT EXISTS lab8 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

From this folder, run these commands in PowerShell. If you already have an .env file, keep it and update the MySQL settings manually.

```powershell
composer install
Copy-Item .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8000
```

Set the database user and password in .env before migrating. The API routes are already registered in bootstrap/app.php.

## Requests

Import the collection from postman/ and run it against http://127.0.0.1:8000. Its category_id defaults to 1. If the database already contained categories before seeding, set it to the ID of Informatique.

The list route accepts name, price_min, price_max, sort, direction and page. Example: `/api/products?sort=price,quantity&direction=desc&page=2`. Send `Accept: application/json` when calling the API directly.

Run `php artisan test` for the SQLite feature suite.
