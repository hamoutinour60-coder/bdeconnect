<?php
namespace App\Http\Controllers;

use App\Models\Evenement;
use App\Http\Requests\EvenementRequest;
use Inertia\Inertia;

class EvenementController extends Controller {
    public function index() {
        $evenements = Evenement::aVenir()
            ->withCount(['inscriptionsConfirmees as inscrits'])
            ->get();
        return Inertia::render('Evenements/Index', ['evenements' => $evenements]);
    }

    public function adminIndex() {
        $evenements = Evenement::withCount([
            'inscriptionsConfirmees as inscrits',
            'listeAttente as en_attente'
        ])->latest()->paginate(10);
        return Inertia::render('Admin/Evenements/Index', ['evenements' => $evenements]);
    }

    public function create() {
        return Inertia::render('Admin/Evenements/Create');
    }

    public function store(EvenementRequest $request) {
        Evenement::create([...$request->validated(), 'created_by' => auth()->id()]);
        return redirect()->route('admin.evenements.index')->with('success', 'Événement créé!');
    }

    public function edit(Evenement $evenement) {
        if ($evenement->estTermine()) abort(403, 'Événement terminé.');
        return Inertia::render('Admin/Evenements/Edit', ['evenement' => $evenement]);
    }

    public function update(EvenementRequest $request, Evenement $evenement) {
        if ($evenement->estTermine()) abort(403, 'Impossible de modifier un événement terminé.');
        $evenement->update($request->validated());
        return redirect()->route('admin.evenements.index')->with('success', 'Événement mis à jour!');
    }

    public function destroy(Evenement $evenement) {
        if ($evenement->estTermine()) abort(403, 'Impossible de supprimer un événement terminé.');
        $evenement->delete();
        return redirect()->route('admin.evenements.index')->with('success', 'Événement supprimé!');
    }
public function publicIndex() {
        $evenements = Evenement::where('date_fin', '>=', now())
                      ->orderBy('date_debut')
                      ->get();
        return Inertia::render('Welcome', ['evenements' => $evenements]);
    }
}