import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-neutral-100 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
            <aside className="w-64 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col">
                <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
                    <span className="text-xl font-bold bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent">SmartCloud</span>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition">
                        <span className="font-medium">Overview</span>
                    </Link>
                    <Link href="/dashboard/accounts" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition">
                        <span className="font-medium">Cloud Accounts</span>
                    </Link>
                    <Link href="/dashboard/services" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition">
                        <span className="font-medium">Services</span>
                    </Link>
                </nav>
                <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
                    <Link href="/api/auth/signout" className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition">
                        <span className="font-medium">Sign Out</span>
                    </Link>
                </div>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
