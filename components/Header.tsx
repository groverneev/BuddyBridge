"use client";

import { useEffect, useState } from "react";
import Link from "@/components/HoverLink";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import BridgeMark from "@/components/BridgeMark";

const links = [
  { href: "/walk-with-buddy", label: "Walk with Buddy" },
  { href: "/our-story", label: "Our story" },
  { href: "/about", label: "About" },
  { href: "/volunteer/signup", label: "Volunteer" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 md:px-8">
        <Link href="/" className="flex items-center gap-2 text-ink">
          <BridgeMark className="size-7 text-accent" />
          <span className="text-[21px] font-semibold tracking-[-0.01em]">
            BuddyBridge
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-[17px] transition-colors ${
                  active ? "text-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/helpers" className="btn btn-primary btn-sm">
            Find a helper
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen((open) => !open)}
          className="-mr-2 flex size-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-raised lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <X className="size-6" strokeWidth={1.5} />
          ) : (
            <Menu className="size-6" strokeWidth={1.5} />
          )}
        </button>
      </nav>

      {menuOpen && (
        <div className="rise-in border-t border-line bg-paper px-6 pt-2 pb-6 lg:hidden">
          <ul className="divide-y divide-line">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-4 text-xl text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/helpers" className="btn btn-primary mt-4 w-full">
            Find a helper
          </Link>
        </div>
      )}
    </header>
  );
}
