import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req) {
    try {
        const { token } = await req.json();
        console.log("🔍 Verification attempt for token:", token);

        if (!token) {
            return NextResponse.json({ error: "Missing token" }, { status: 400 });
        }

        // 1. Find the token
        const existingToken = await prisma.verificationToken.findUnique({
            where: { token },
        });

        if (!existingToken) {
            console.warn("❌ Token not found in database:", token);
            return NextResponse.json({ error: "Invalid or expired token" }, { status: 400 });
        }

        console.log("✅ Token found for identifier:", existingToken.identifier);

        // 2. Check expiration
        if (new Date() > existingToken.expires) {
            console.warn("❌ Token expired for:", existingToken.identifier);
            await prisma.verificationToken.delete({ where: { token } });
            return NextResponse.json({ error: "Token expired" }, { status: 400 });
        }

        // 3. Find user
        const existingUser = await prisma.user.findFirst({
            where: { email: existingToken.identifier },
        });

        if (!existingUser) {
            console.error("❌ User associated with token does not exist:", existingToken.identifier);
            return NextResponse.json({ error: "User does not exist" }, { status: 400 });
        }

        // 4. Update User to Verified
        await prisma.user.update({
            where: { id: existingUser.id },
            data: {
                emailVerified: new Date(),
            },
        });

        console.log("🎉 User verified successfully:", existingUser.email);

        // 5. Delete the used token
        await prisma.verificationToken.delete({
            where: { token },
        });

        return NextResponse.json({ success: "Email verified successfully!" });

    } catch (error) {
        console.error("❌ Verification error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
