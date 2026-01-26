import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req) {
    try {
        const { token } = await req.json();

        if (!token) {
            return NextResponse.json({ error: "Missing token" }, { status: 400 });
        }

        // 1. Find the token
        const existingToken = await prisma.verificationToken.findUnique({
            where: { token },
        });

        if (!existingToken) {
            return NextResponse.json({ error: "Invalid or expired token" }, { status: 400 });
        }

        // 2. Check expiration
        if (new Date() > existingToken.expires) {
            await prisma.verificationToken.delete({ where: { id: existingToken.id } });
            return NextResponse.json({ error: "Token expired" }, { status: 400 });
        }

        // 3. Find user
        const existingUser = await prisma.user.findFirst({
            where: { email: existingToken.identifier },
        });

        if (!existingUser) {
            return NextResponse.json({ error: "User does not exist" }, { status: 400 });
        }

        // 4. Update User to Verified
        await prisma.user.update({
            where: { id: existingUser.id },
            data: {
                emailVerified: new Date(),
            },
        });

        // 5. Delete the used token
        await prisma.verificationToken.delete({
            where: { id: existingToken.id },
        });

        return NextResponse.json({ success: "Email verified successfully!" });

    } catch (error) {
        console.error("Verification error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
