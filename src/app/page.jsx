"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: session, status } = useSession();

  // Loading State
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
      </div>
    );
  }

  // Logged In Design
  if (session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center -mt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl w-full glass rounded-3xl p-10 text-center"
        >
          <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400">
            Welcome back, {session.user.name || session.user.email}!
          </h1>
          <p className="text-zinc-400 mb-8 text-lg">
            Ready to land your next big project?
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/dashboard"
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 text-white font-semibold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-violet-500/25 hover:scale-105"
            >
              Go to Dashboard
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // Public Home Design
  return (
    <div className="min-h-screen flex flex-col items-center justify-center -mt-16 px-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-6">
          AI-Powered Proposal Generator
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Next Job <br />
          <span className="text-gradient">Bot</span>
        </h1>
        <p className="text-zinc-400 text-lg md:text-xl mb-10 max-w-lg mx-auto">
          Create professional Upwork proposals tailored from your profile and projects in seconds.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/register"
            className="bg-white text-zinc-950 hover:bg-zinc-200 font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:scale-105"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="glass hover:bg-white/10 text-white font-semibold py-3 px-8 rounded-xl transition-all border border-white/10 hover:border-white/20"
          >
            Login
          </Link>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none -z-10 mix-blend-screen animate-pulse" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl pointer-events-none -z-10 mix-blend-screen animate-pulse delay-1000" />
    </div>
  );
}
