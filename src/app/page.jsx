"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import ScrollStack, { ScrollStackItem } from "./components/ScrollStack";
import SpotlightCard from "./components/SpotlightCard";

export default function Home() {
  const { data: session, status } = useSession();

  // If loading, you can show a loader
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    );
  }

  // If logged in, show dashboard-style welcome page
  if (session?.user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-xl bg-[#101419]/90 backdrop-blur-sm rounded-2xl shadow-lg p-10 text-white text-center">
          <h1 className="text-4xl font-bold mb-4">
            Welcome back, {session.user.name || session.user.email}!
          </h1>
          <p className="text-white/90 mb-8">
            Go to your dashboard to manage your projects and proposals.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/dashboard"
              className="bg-[#984447] hover:bg-[#476C9B] text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If not logged in, show the scroll stack landing page
  return (
    <div className="min-h-screen">
      <ScrollStack 
        useWindowScroll={true}
        itemDistance={200}
        itemScale={0.02}
        itemStackDistance={60}
        stackPosition="30%"
        scaleEndPosition="20%"
        baseScale={0.9}
        rotationAmount={1}
        blurAmount={0.3}
      >
      {/* Hero Section */}
      <ScrollStackItem itemClassName="text-white">
        <SpotlightCard 
          className="h-full bg-[rgba(45,27,105,0.9)] border-[rgba(255,255,255,0.1)] backdrop-blur-sm"
          spotlightColor="rgba(255, 255, 255, 0.15)"
        >
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Next Job Bot
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              Create professional Upwork proposals with AI — tailored from your profile and projects. 
              Land more clients with personalized, high-converting proposals.
            </p>
            <div className="flex gap-4">
              <Link
                href="/register"
                className="bg-[rgba(45,27,105,0.9)] hover:bg-[rgba(45,27,105,1)] text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg border border-[rgba(255,255,255,0.1)] backdrop-blur-sm"
              >
                Get Started
              </Link>
              <Link
                href="/login"
                className="bg-transparent border-2 border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(45,27,105,0.3)] text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg backdrop-blur-sm"
              >
                Login
              </Link>
            </div>
          </div>
        </SpotlightCard>
      </ScrollStackItem>

      </ScrollStack>
    </div>
  );
}
