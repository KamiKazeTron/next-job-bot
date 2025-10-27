"use client";

import GooeyNavbar from "./components/GooeyNavbar";
import RippleGrid from "./components/RippleGrid";
import { SessionProvider } from "next-auth/react";
import "./globals.css";

export default function RootLayout({ children }) { 
  return (
    <html lang="en">
      <body className="m-0 p-0 min-h-screen relative">
        <div className="fixed inset-0 z-0">
          <RippleGrid 
            gridColor="#ffffff"
            rippleIntensity={0.05}
            gridSize={10.0}
            gridThickness={15.0}
            fadeDistance={1.5}
            vignetteStrength={2.0}
            glowIntensity={0.1}
            opacity={1.0}
            gridRotation={0}
            mouseInteraction={true}
            mouseInteractionRadius={1}
          />
        </div>
        <SessionProvider>
          <GooeyNavbar />
          <main className="relative z-10 p-5 pt-16">{children}</main>
        </SessionProvider>
      </body>
    </html>
  ); 
}
