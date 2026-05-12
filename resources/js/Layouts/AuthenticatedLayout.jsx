import { Link, usePage } from '@inertiajs/react';

export default function AuthenticatedLayout({ children }) {
    const { auth } = usePage().props;
    const isAdmin = auth.user.role === 'admin';

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 flex justify-between h-16 items-center">
                    <Link href="/" className="text-xl font-bold text-red-600">BDEConnect</Link>
                    <div className="flex items-center gap-6">
                        {isAdmin ? (
                            <>
                                <Link href="/admin/dashboard" className="text-sm text-gray-600 hover:text-red-600 font-medium">Dashboard</Link>
                                <Link href="/admin/evenements" className="text-sm text-gray-600 hover:text-red-600 font-medium">Événements</Link>
                            </>
                        ) : (
                            <>
                                <Link href="/" className="text-sm text-gray-600 hover:text-red-600 font-medium">Accueil</Link>
                                <Link href="/mes-inscriptions" className="text-sm text-gray-600 hover:text-red-600 font-medium">Mes inscriptions</Link>
                            </>
                        )}
                        <div className="flex items-center gap-3 border-l pl-4">
                            <span className="text-sm text-gray-500">{auth.user.name}</span>
                            <Link href="/logout" method="post" as="button"
                                className="bg-red-600 hover:bg-red-700 text-white text-sm px-3 py-1.5 rounded-lg transition">
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
            <main className="py-6 px-4">{children}</main>
        </div>
    );
}