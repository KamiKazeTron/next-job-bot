"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { motion } from "framer-motion";

function VerifyContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get("token");

    const [status, setStatus] = useState("verifying"); // verifying | success | error
    const [message, setMessage] = useState("Verifying your email...");

    useEffect(() => {
        if (!token) {
            setStatus("error");
            setMessage("Invalid verification link.");
            return;
        }

        const verifyEmail = async () => {
            try {
                const response = await axios.post("/api/verify", { token });
                setStatus("success");
                setMessage(response.data.success || "Email verified successfully!");

                // Redirect to login after 3 seconds
                setTimeout(() => {
                    router.push("/login");
                }, 3000);
            } catch (error) {
                setStatus("error");
                setMessage(error.response?.data?.error || "Verification failed.");
            }
        };

        verifyEmail();
    }, [token, router]);

    return (
        <div className="min-h-screen flex items-center justify-center p-6 -mt-20">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full glass rounded-3xl p-10 text-center"
            >
                <div className="flex justify-center mb-6">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl
            ${status === "verifying" ? "bg-violet-500/20 text-violet-400 animate-pulse" :
                            status === "success" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                        }`}
                    >
                        {status === "verifying" && "⏳"}
                        {status === "success" && "✅"}
                        {status === "error" && "❌"}
                    </div>
                </div>

                <h1 className="text-2xl font-bold text-white mb-2">
                    {status === "verifying" && "Verifying Email"}
                    {status === "success" && "Email Verified!"}
                    {status === "error" && "Verification Failed"}
                </h1>

                <p className="text-zinc-400 mb-8">{message}</p>

                {status === "error" && (
                    <Link
                        href="/login"
                        className="inline-block bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-xl transition-colors"
                    >
                        Back to Login
                    </Link>
                )}

                {status === "success" && (
                    <p className="text-sm text-zinc-500">Redirecting to login in 3 seconds...</p>
                )}

            </motion.div>
        </div>
    );
}

export default function VerifyPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-violet-500"></div>
            </div>
        }>
            <VerifyContent />
        </Suspense>
    );
}
