import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Dashboard({ stats, evenements }) {
    return (
        <AuthenticatedLayout>
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-8">Dashboard Admin</h1>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    {[
                        { label: 'Total Événements', value: stats.total_evenements, color: 'bg-blue-100 text-blue-700' },
                        { label: 'À venir', value: stats.evenements_a_venir, color: 'bg-green-100 text-green-700' },
                        { label: 'Inscrits', value: stats.total_inscrits, color: 'bg-yellow-100 text-yellow-700' },
                        { label: 'En attente', value: stats.en_attente, color: 'bg-red-100 text-red-700' },
                    ].map((s, i) => (
                        <div key={i} className={`rounded-2xl p-5 ${s.color}`}>
                            <p className="text-sm font-medium">{s.label}</p>
                            <p className="text-3xl font-bold mt-1">{s.value}</p>
                        </div>
                    ))}
                </div>
                <h2 className="text-xl font-semibold mb-4">Derniers événements</h2>
                <table className="w-full bg-white rounded-2xl shadow overflow-hidden">
                    <thead className="bg-gray-50">
                        <tr>
                            {['Titre', 'Lieu', 'Inscrits', 'En attente'].map(h => (
                                <th key={h} className="text-left p-4 text-sm font-medium text-gray-600">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {evenements.map(ev => (
                            <tr key={ev.id} className="border-t">
                                <td className="p-4">{ev.titre}</td>
                                <td className="p-4">{ev.lieu}</td>
                                <td className="p-4">{ev.inscrits}</td>
                                <td className="p-4">{ev.en_attente}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}