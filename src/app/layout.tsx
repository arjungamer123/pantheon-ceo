import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pantheon — CEO Control Plane",
  description: "Zeus's operating surface for the multi-agent marketing platform",
};

function Nav() {
  const links = [
    { href: "/", label: "⚡ Dashboard" },
    { href: "/agents", label: "Agents" },
    { href: "/initiatives", label: "Initiatives" },
    { href: "/tasks", label: "Tasks" },
    { href: "/decisions", label: "Decisions" },
    { href: "/routes", label: "Routes" },
    { href: "/activity", label: "Activity" },
  ];

  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-3 flex items-center gap-6">
      <span className="text-lg font-bold text-white tracking-tight">Pantheon</span>
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className="text-sm text-zinc-400 hover:text-white transition-colors"
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-zinc-950 text-zinc-100 min-h-screen`}>
        <Nav />
        <main className="max-w-7xl mx-auto px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
