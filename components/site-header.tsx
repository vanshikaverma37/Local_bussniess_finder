"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { useFavorites } from "@/components/favorites-provider";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/favorites", label: "Favorites" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { favorites } = useFavorites();

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(31,26,23,0.08)] bg-[rgba(251,246,238,0.82)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#c4633a_0%,#a64d2b_100%)] text-lg font-bold text-white shadow-[0_12px_32px_-18px_rgba(196,99,58,0.8)]">
            L
          </div>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[#c4633a]">Local</div>
            <div className="text-base font-semibold text-[#1f1a17]">Business Finder</div>
          </div>
        </Link>

        <nav className="flex items-center gap-2 rounded-full border border-[#ead9ce] bg-[#f8f1ea] p-1.5 shadow-[0_10px_25px_-25px_rgba(31,26,23,0.6)]">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "rounded-full px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-[#c4633a] text-white shadow-[0_10px_25px_-15px_rgba(196,99,58,0.7)]"
                    : "text-[#4d413d] hover:bg-white hover:text-[#1f1a17]",
                ].join(" ")}
              >
                {item.label}
                {item.href === "/favorites" && favorites.length > 0 && (
                  <span className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-[#f2d5c6] px-1.5 py-0.5 text-[10px] font-semibold text-[#a64d2b]">
                    {favorites.length}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
