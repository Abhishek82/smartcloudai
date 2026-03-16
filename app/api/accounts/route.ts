import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { encrypt } from '@/lib/encryption';
import { STSClient, GetCallerIdentityCommand } from "@aws-sdk/client-sts";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user?.email) {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const body = await req.json();
        const { name, accessKeyId, secretAccessKey, region } = body;

        if (!name || !accessKeyId || !secretAccessKey) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        // 1. Validate Credentials with AWS STS
        try {
            const client = new STSClient({
                region: region || "us-east-1",
                credentials: {
                    accessKeyId,
                    secretAccessKey,
                },
            });
            const command = new GetCallerIdentityCommand({});
            await client.send(command);
        } catch (awsError) {
            console.error("AWS Validation Error", awsError);
            return new NextResponse("Invalid AWS Credentials", { status: 400 });
        }

        // 2. Encrypt Secret Key
        const encryptedSecret = encrypt(secretAccessKey);
        const credentialsJson = JSON.stringify({
            accessKeyId,
            secretAccessKey: encryptedSecret, // Storing encrypted
            region: region || "us-east-1"
        });

        // 3. Find User & Tenant (Simplified: Creating a default tenant if none exists for now, 
        //    or assuming user belongs to one. For this stage, we'll Attach to the user's first tenant 
        //    or create one if needed to keep it simple.)

        // Check if user has a membership
        let tenantId;
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            include: { memberships: true }
        });

        if (user?.memberships.length === 0) {
            // Create default tenant
            const tenant = await prisma.tenant.create({
                data: {
                    name: `${user.name || 'User'}'s Org`,
                    slug: `org-${user.id.slice(0, 8)}`,
                    members: {
                        create: {
                            userId: user.id,
                            role: "OWNER"
                        }
                    }
                }
            });
            tenantId = tenant.id;
        } else {
            tenantId = user?.memberships[0].tenantId;
        }

        if (!tenantId) return new NextResponse("Tenant Error", { status: 500 });

        const account = await prisma.cloudAccount.create({
            data: {
                name,
                provider: "AWS",
                credentials: credentialsJson,
                tenantId
            }
        });

        return NextResponse.json(account);

    } catch (error) {
        console.log("[ACCOUNTS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
