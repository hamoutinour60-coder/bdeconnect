<?php
namespace App\Http\Controllers;

use App\Models\Evenement;
use App\Models\Inscription;
use App\Services\InscriptionService;
use Inertia\Inertia;

class InscriptionController extends Controller {
    public function __construct(private InscriptionService $service) {}

    public function store(Evenement $evenement) {
        try {
            $inscription = $this->service->inscrire(auth()->user(), $evenement);
            $message = $inscription->statut === 'confirmée' ? 'Inscription confirmée!' : 'Vous êtes en liste d\'attente.';
            return redirect()->back()->with('success', $message);
        } catch (\Exception $e) {
            return redirect()->back()->with('error', $e->getMessage());
        }
    }

    public function destroy(Inscription $inscription) {
        if ($inscription->user_id !== auth()->id()) abort(403);
        $this->service->annuler($inscription);
        return redirect()->back()->with('success', 'Inscription annulée.');
    }

    public function mesInscriptions() {
        $inscriptions = auth()->user()->inscriptions()
            ->with('evenement')
            ->whereIn('statut', ['confirmée', 'liste_attente'])
            ->latest()->get();
        return Inertia::render('Etudiant/MesInscriptions', ['inscriptions' => $inscriptions]);
    }
}