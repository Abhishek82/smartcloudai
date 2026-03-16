import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { email, password, name } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
        }

        const exists = await prisma.user.findUnique({
            where: { email },
        });

        if (exists) {
            return NextResponse.json({ error: "User already exists with this email" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                name,
                password: hashedPassword,
                memberships: {
                    create: {
                        role: "OWNER",
                        tenant: {
                            create: {
                                name: `${name || 'User'}'s Org`,
                                slug: `org-${Date.now()}` // Simple unique slug
                            }
                        }
                    }
                }
            },
        });

        return NextResponse.json(user);
    } catch (error) {
        console.log("REGISTER_ERROR", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
