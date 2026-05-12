import { useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post, errors } = useForm({
        titre: '', description: '', date_debut: '', date_fin: '',
        lieu: '', capacite_max: '', prix: '0',
    });

    return (
        <div className="max-w-2xl mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Créer un Événement</h1>
            <div className="bg-white rounded-2xl shadow p-6 space-y-4">
                {[
                    { label: 'Titre', key: 'titre', type: 'text' },
                    { label: 'Lieu', key: 'lieu', type: 'text' },
                    { label: 'Date début', key: 'date_debut', type: 'datetime-local' },
                    { label: 'Date fin', key: 'date_fin', type: 'datetime-local' },
                    { label: 'Capacité max', key: 'capacite_max', type: 'number' },
                    { label: 'Prix (MAD)', key: 'prix', type: 'number' },
                ].map(f => (
                    <div key={f.key}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                        <input type={f.type} value={data[f.key]}
                            onChange={e => setData(f.key, e.target.value)}
                            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400" />
                        {errors[f.key] && <p className="text-red-500 text-xs mt-1">{errors[f.key]}</p>}
                    </div>
                ))}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea value={data.description} onChange={e => setData('description', e.target.value)}
                        className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400" rows={3} />
                </div>
                <button onClick={() => post(route('admin.evenements.store'))}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl transition">
                    Créer l'événement
                </button>
            </div>
        </div>
    );
}