import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, usePage } from '@inertiajs/react';

export default function Index({ evenements }) {
    const { flash } = usePage().props;
    return (
        <AuthenticatedLayout>
            <div className="max-w-6xl mx-auto">
                {flash?.success && <div className="bg-green-100 text-green-700 p-3 rounded-xl mb-4">{flash.success}</div>}
                {flash?.error && <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-4">{flash.error}</div>}
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Gestion Événements</h1>
                    <Link href={route('admin.evenements.create')} className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700">+ Créer</Link>
                </div>
                <table className="w-full bg-white rounded-2xl shadow overflow-hidden">
                    <thead className="bg-gray-50">
                        <tr>
                            {['Titre', 'Date', 'Capacité', 'Inscrits', 'Attente', 'Actions'].map(h => (
                                <th key={h} className="text-left p-4 text-sm font-medium text-gray-600">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {evenements.data.map(ev => (
                            <tr key={ev.id} className="border-t hover:bg-gray-50">
                                <td className="p-4 font-medium">{ev.titre}</td>
                                <td className="p-4">{new Date(ev.date_debut).toLocaleDateString('fr-FR')}</td>
                                <td className="p-4">{ev.capacite_max}</td>
                                <td className="p-4">{ev.inscrits}</td>
                                <td className="p-4">{ev.en_attente}</td>
                                <td className="p-4 flex gap-3">
                                    <Link href={route('admin.evenements.edit', ev.id)} className="text-blue-600 hover:underline text-sm">Modifier</Link>
                                    <Link href={route('admin.evenements.export', ev.id)} className="text-green-600 hover:underline text-sm">CSV</Link>
                                    <Link href={route('admin.evenements.destroy', ev.id)} method="delete" as="button" className="text-red-600 hover:underline text-sm">Supprimer</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}