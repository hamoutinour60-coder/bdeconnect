import { Link, usePage } from '@inertiajs/react';

export default function Index({ evenements }) {
    const { flash, auth } = usePage().props;

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 flex justify-between h-16 items-center">
                    <span className="text-xl font-bold text-red-600">BDEConnect</span>
                    <div className="flex gap-4 items-center">
                        {auth?.user ? (
                            <>
                                <Link href="/mes-inscriptions" className="text-sm text-gray-600 hover:text-red-600">Mes inscriptions</Link>
                                <Link href="/logout" method="post" as="button"
                                    className="bg-red-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-red-700">
                                    Logout
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="text-sm text-gray-600 hover:text-red-600">Login</Link>
                                <Link href="/register" className="bg-red-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-red-700">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>
            <div className="max-w-6xl mx-auto py-10 px-4">
                {flash?.success && <div className="bg-green-100 text-green-700 p-3 rounded-xl mb-6">{flash.success}</div>}
                {flash?.error && <div className="bg-red-100 text-red-700 p-3 rounded-xl mb-6">{flash.error}</div>}
                <h1 className="text-3xl font-bold mb-8">Événements à venir</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {evenements.map(ev => (
                        <div key={ev.id} className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                            <h2 className="text-xl font-semibold text-gray-800">{ev.titre}</h2>
                            <p className="text-gray-500 text-sm mt-1">📍 {ev.lieu}</p>
                            <p className="text-gray-500 text-sm">📅 {new Date(ev.date_debut).toLocaleDateString('fr-FR')}</p>
                            <div className="mt-3 flex justify-between items-center">
                                <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                                    ev.capacite_max - ev.inscrits > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                    {ev.capacite_max - ev.inscrits > 0 ? `${ev.capacite_max - ev.inscrits} places` : 'Complet'}
                                </span>
                                <span className="text-gray-700 font-bold">{ev.prix > 0 ? `${ev.prix} MAD` : 'Gratuit'}</span>
                            </div>
                            <Link href={route('inscriptions.store', ev.id)} method="post" as="button"
                                className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl transition text-center block">
                                S'inscrire
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}