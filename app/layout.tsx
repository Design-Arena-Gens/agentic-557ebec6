import "./globals.css";
import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Mobile Workout Planner",
  description: "Plan and track your weekly workouts on the go."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#2563eb"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-zinc-950">
      <body className="min-h-screen bg-zinc-950 font-display text-zinc-50 antialiased">
        <main className="mx-auto flex min-h-screen max-w-md flex-col bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950">
          {children}
        </main>
      </body>
    </html>
  );
}
