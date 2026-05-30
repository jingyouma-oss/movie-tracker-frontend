import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Book Tracker",
  description: "Week 4 full stack book tracker frontend",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/books", label: "My Books" },
  { href: "/books/new", label: "Add Book" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-stone-50 text-stone-900">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col">
          <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
            <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Link href="/" className="text-xl font-semibold tracking-tight">
                  Book Tracker
                </Link>
                <p className="text-sm text-stone-600">
                  Next.js + FastAPI + PostgreSQL integration lab
                </p>
              </div>
              <nav className="flex flex-wrap gap-3 text-sm font-medium">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-full border border-stone-300 px-4 py-2 transition hover:border-emerald-500 hover:text-emerald-700"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </header>
          <main className="flex-1 px-6 py-10">{children}</main>
          <footer className="border-t border-stone-200 px-6 py-5 text-sm text-stone-500">
            Week 4 Lab: Databases & Full Stack Integration
          </footer>
        </div>
      </body>
    </html>
  );
}
