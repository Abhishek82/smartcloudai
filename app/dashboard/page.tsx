export default function DashboardPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
                    <h2 className="text-sm font-medium text-neutral-500 mb-2">Active Services</h2>
                    <p className="text-4xl font-bold text-blue-500">0</p>
                </div>

                <div className="p-6 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
                    <h2 className="text-sm font-medium text-neutral-500 mb-2">Connected Accounts</h2>
                    <p className="text-4xl font-bold text-green-500">0</p>
                </div>

                <div className="p-6 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
                    <h2 className="text-sm font-medium text-neutral-500 mb-2">Pending Tasks</h2>
                    <p className="text-4xl font-bold text-amber-500">0</p>
                </div>
            </div>

            <div className="mt-8">
                <div className="p-6 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
                    <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
                    <div className="text-neutral-500 text-sm">No recent activity</div>
                </div>
            </div>
        </div>
    )
}
