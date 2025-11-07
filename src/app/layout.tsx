import type { Metadata } from "next";
import "./globals.css";
import MainNav from "@/components/Navigation/MainNav";

export const metadata: Metadata = {
  title: "Study Tracker",
  description: "Track your study sessions and subjects.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <MainNav />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
