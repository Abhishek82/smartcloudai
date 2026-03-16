import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function AccountsPage() {
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) return <div>Unauthorized</div>;

    // Find user's tenant
    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { memberships: true }
    });

    const tenantId = user?.memberships[0]?.tenantId;

    if (!tenantId) return <div>Unauthorized: No Tenant Found</div>;

    let accounts = [];
    if (tenantId) {
        accounts = await prisma.cloudAccount.findMany({
            where: { tenantId }
        });
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Cloud Accounts</h1>
                <Link
                    href="/dashboard/accounts/new"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-500"
                >
                    Connect Account
                </Link>
            </div>

            <div className="grid gap-4">
                {accounts.length === 0 ? (
                    <div className="text-center py-12 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800">
                        <p className="text-neutral-500">No cloud accounts connected yet.</p>
                    </div>
                ) : (
                    accounts.map((account) => (
                        <div key={account.id} className="bg-white dark:bg-neutral-900 p-4 rounded-lg border border-neutral-200 dark:border-neutral-800 flex justify-between items-center">
                            <div>
                                <div className="font-semibold">{account.name}</div>
                                <div className="text-sm text-neutral-500">{account.provider}</div>
                            </div>
                            <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                Connected
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
