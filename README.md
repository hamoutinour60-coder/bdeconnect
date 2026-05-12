# BDEConnect

Application web de gestion des événements du Bureau Des Étudiants (BDE).

## Stack Technologique
- **Backend:** Laravel 11
- **Frontend:** React + Inertia.js
- **CSS:** Tailwind CSS
- **Base de données:** MySQL 8

## Installation

### Prérequis
- PHP 8.2+
- Composer
- Node.js 18+
- MySQL 8

### Étapes

1. **Cloner le projet**
```bash
git clone https://github.com/votre-username/bdeconnect.git
cd bdeconnect
```

2. **Installer les dépendances**
```bash
composer install
npm install
```

3. **Configuration**
```bash
cp .env.example .env
php artisan key:generate
```

4. **Base de données** - Configurer `.env`:
```env
DB_DATABASE=bdeconnect
DB_USERNAME=root
DB_PASSWORD=
```

5. **Migrations + Seeders**
```bash
php artisan migrate --seed
```

6. **Lancer le projet**
```bash
php artisan serve
npm run dev
```

7. **Accéder** → http://localhost:8000

## Comptes de test

| Rôle | Email | Password |
|------|-------|----------|
| Admin | admin@bde.com | password123 |
| Étudiant 1 | e1@bde.ma | password |
| Étudiant 2 | e2@bde.ma | password |
| Étudiant 3 | e3@bde.ma | password |

## Règles de Gestion

- **RG1:** Liste d'attente automatique si capacité atteinte
- **RG2:** Un étudiant ne peut s'inscrire qu'une seule fois
- **RG3:** Promotion automatique en cascade lors d'une annulation
- **RG4:** Modification impossible d'un événement terminé (403)
- **RG5:** Seuls les événements à venir sont visibles publiquement
- **RG6:** Routes admin protégées par middleware (403 si non-admin)