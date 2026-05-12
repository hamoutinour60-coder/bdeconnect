<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Evenement extends Model {
    protected $fillable = [
        'titre', 'description', 'date_debut', 'date_fin',
        'lieu', 'capacite_max', 'prix', 'statut', 'created_by'
    ];

    protected $casts = [
        'date_debut' => 'datetime',
        'date_fin'   => 'datetime',
    ];

    public function inscriptions() {
        return $this->hasMany(Inscription::class);
    }

    public function inscriptionsConfirmees() {
        return $this->hasMany(Inscription::class)->where('statut', 'confirmée');
    }

    public function listeAttente() {
        return $this->hasMany(Inscription::class)
                    ->where('statut', 'liste_attente')
                    ->orderBy('date_inscription');
    }

    public function estTermine(): bool {
        return $this->date_fin->isPast();
    }

    public function scopeAVenir($query) {
        return $query->where('date_fin', '>', now())->where('statut', 'publié');
    }

    public function placesDisponibles(): int {
        return $this->capacite_max - $this->inscriptionsConfirmees()->count();
    }
}