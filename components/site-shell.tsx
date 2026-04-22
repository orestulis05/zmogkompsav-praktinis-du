import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  { href: "/", label: "Pradžia" },
  { href: "/products", label: "Katalogas" },
  { href: "/dashboard", label: "Pasiūlymas" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-base-200">
      <div className="mx-auto max-w-5xl px-4 py-6">
        <header className="mb-8 rounded-lg border border-base-300 bg-base-100 p-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <Link href="/" className="text-2xl font-bold">
                GT3 Vault
              </Link>
              <p className="text-sm text-base-content/70">
                GT3 mašinos tau ir tavo šeimai.
              </p>
            </div>
            <nav className="flex gap-2">
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="btn btn-sm btn-outline">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="mt-10 rounded-lg border border-base-300 bg-base-100 p-4 text-sm text-base-content/70">
          © 2026 - originalus footerio tekstas 👍
        </footer>
      </div>
    </div>
  );
}
