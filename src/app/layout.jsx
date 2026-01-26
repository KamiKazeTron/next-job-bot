"use client";

//Root Layout

import Navbar from "./components/Navbar";
import { SessionProvider } from "next-auth/react";
import { Outfit } from "next/font/google";
import "./globals.css";
import Beams from "@/components/Beams";

const outfit = Outfit({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.className} text-zinc-100 min-h-screen selection:bg-violet-500/30`}>
        <SessionProvider>
          <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-black">
            <Beams
              beamWidth={2}
              beamHeight={15}
              beamNumber={12}
              lightColor="#c27dff"
              speed={2}
              noiseIntensity={1.75}
              scale={0.2}
              rotation={0}
            />
          </div>
          <Navbar />
          <main className="relative z-10 p-5">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
