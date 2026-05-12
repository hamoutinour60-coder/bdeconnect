import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, usePage } from '@inertiajs/react';

export default function MesInscriptions({ inscriptions }) {
    const { flash } = usePage().props;
    return (
        <AuthenticatedLayout>
            <div className="max-w-4xl mx-auto">
                {flash?.success && <div className="bg-green-100 text-green-700 p-3 rounded-xl mb-4">{flash.success}</div>}
                <h1 className="text-3xl font-bold mb-8">Mes Inscriptions</h1>
                {inscriptions.length === 0 && <p className="text-gray-500 text-center py-10">Aucune inscription.</p>}
                <div className="space-y-4">
                    {inscriptions.map(i => (
                        <div key={i.id} className="bg-white rounded-2xl shadow p-5 flex justify-between items-center">
                            <div>
                                <h2 className="font-semibold text-lg">{i.evenement.titre}</h2>
                                <p className="text-gray-500 text-sm">📍 {i.evenement.lieu}</p>
                                <p className="text-gray-500 text-sm">📅 {new Date(i.evenement.date_debut).toLocaleDateString('fr-FR')}</p>
                                <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block font-medium ${
                                    i.statut === 'confirmée' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                }`}>
                                    {i.statut === 'confirmée' ? '✅ Confirmée' : '⏳ Liste d\'attente'}
                                </span>
                            </div>
                            <Link href={route('inscriptions.destroy', i.id)} method="delete" as="button"
                                className="bg-red-100 text-red-600 hover:bg-red-200 px-4 py-2 rounded-xl text-sm transition">
                                Annuler
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}