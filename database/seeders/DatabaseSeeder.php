<?php
namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder {
    public function run(): void {
        // Créer seulement si n'existe pas
        User::firstOrCreate(
            ['email' => 'admin@bde.com'],
            ['name' => 'Admin BDE', 'password' => Hash::make('password123'), 'role' => 'admin']
        );
        User::firstOrCreate(
            ['email' => 'e1@bde.ma'],
            ['name' => 'Etudiant 1', 'password' => Hash::make('password'), 'role' => 'etudiant']
        );
        User::firstOrCreate(
            ['email' => 'e2@bde.ma'],
            ['name' => 'Etudiant 2', 'password' => Hash::make('password'), 'role' => 'etudiant']
        );
        User::firstOrCreate(
            ['email' => 'e3@bde.ma'],
            ['name' => 'Etudiant 3', 'password' => Hash::make('password'), 'role' => 'etudiant']
        );
    }
}