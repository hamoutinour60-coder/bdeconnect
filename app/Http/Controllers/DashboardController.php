<?php
namespace App\Http\Controllers;

use App\Models\Evenement;
use App\Models\Inscription;
use Inertia\Inertia;

class DashboardController extends Controller {
    public function index() {
        $stats = [
            'total_evenements'   => Evenement::count(),
            'evenements_a_venir' => Evenement::aVenir()->count(),
            'total_inscrits'     => Inscription::where('statut', 'confirmée')->count(),
            'en_attente'         => Inscription::where('statut', 'liste_attente')->count(),
        ];
        $evenements = Evenement::withCount([
            'inscriptionsConfirmees as inscrits',
            'listeAttente as en_attente'
        ])->latest()->take(5)->get();
        return Inertia::render('Admin/Dashboard', ['stats' => $stats, 'evenements' => $evenements]);
    }

    public function exportCSV(Evenement $evenement) {
        $inscriptions = $evenement->inscriptions()->with('user')->where('statut', 'confirmée')->get();
        return response()->streamDownload(function () use ($inscriptions) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, ['Nom', 'Email', 'Date inscription', 'Statut']);
            foreach ($inscriptions as $i) {
                fputcsv($handle, [$i->user->name, $i->user->email, $i->date_inscription->format('d/m/Y H:i'), $i->statut]);
            }
            fclose($handle);
        }, "inscrits_{$evenement->titre}.csv");
    }
}