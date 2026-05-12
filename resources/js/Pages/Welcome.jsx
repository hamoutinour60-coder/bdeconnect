import { Head, Link } from '@inertiajs/react';

export default function Welcome({ evenements }) {
    return (
        <>
            <Head title="BDEConnect" />
            <div className="min-h-screen bg-gray-50">
                <header className="bg-white shadow p-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-red-600">BDEConnect</h1>
                    <div className="space-x-4">
                        <Link href="/login" className="text-gray-600 hover:text-red-600">Login</Link>
                        <Link href="/register" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">Register</Link>
                    </div>
                </header>

                <main className="max-w-4xl mx-auto p-6">
                    <h2 className="text-xl font-semibold mb-4">Événements à venir</h2>
                    {evenements && evenements.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4">
                            {evenements.map(e => (
                                <div key={e.id} className="bg-white rounded shadow p-4">
                                    <h3 className="text-lg font-bold">{e.titre}</h3>
                                    <p className="text-gray-500">{e.lieu} — {e.date_debut}</p>
                                    <p className="text-sm mt-2">{e.description}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500">Aucun événement à venir.</p>
                    )}
                </main>
            </div>
        </>
    );
}