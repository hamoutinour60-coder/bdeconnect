<?php
namespace App\Services;

use App\Models\Evenement;
use App\Models\Inscription;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class InscriptionService {
    public function inscrire(User $user, Evenement $evenement): Inscription {
        return DB::transaction(function () use ($user, $evenement) {
            $dejaInscrit = Inscription::where('user_id', $user->id)
                ->where('evenement_id', $evenement->id)
                ->whereIn('statut', ['confirmée', 'liste_attente'])
                ->exists();

            if ($dejaInscrit) {
                throw new \Exception('Vous êtes déjà inscrit à cet événement.');
            }

            $statut = $evenement->placesDisponibles() > 0 ? 'confirmée' : 'liste_attente';

            return Inscription::create([
                'user_id'          => $user->id,
                'evenement_id'     => $evenement->id,
                'statut'           => $statut,
                'date_inscription' => now(),
            ]);
        });
    }

    public function annuler(Inscription $inscription): void {
        DB::transaction(function () use ($inscription) {
            $etaitConfirmee = $inscription->statut === 'confirmée';
            $inscription->update(['statut' => 'annulée']);

            if ($etaitConfirmee) {
                $suivant = Inscription::where('evenement_id', $inscription->evenement_id)
                    ->where('statut', 'liste_attente')
                    ->orderBy('date_inscription')
                    ->first();

                if ($suivant) {
                    $suivant->update(['statut' => 'confirmée']);
                }
            }
        });
    }
}