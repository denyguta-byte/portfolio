"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/lib/portfolio-content";
import SharedButton from "@/components/shared/SharedButton";
import SharedContainer from "@/components/shared/SharedContainer";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-[rgba(19,19,19,0.68)] backdrop-blur-md">
      <SharedContainer as="div" className="flex items-center justify-between py-6">
        <Link
          className="font-headline text-2xl font-extrabold tracking-[-0.06em] text-white"
          href="/"
        >
          DENY GUTAWAN
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive =
              item.href === "/case-study" ? pathname === "/case-study" : pathname === "/";

            return (
              <a
                className={`border-b pb-1 font-headline text-sm uppercase tracking-[0.16em] transition ${
                  isActive
                    ? "border-white text-white"
                    : "border-transparent text-[var(--color-muted)] hover:text-white"
                }`}
                href={item.href}
                key={item.label}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden md:block">
          <SharedButton href="/#contact" className="px-6 py-3">
            Contact
          </SharedButton>
        </div>

        <button
          aria-label="Toggle navigation"
          className="inline-flex items-center justify-center text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
          type="button"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </SharedContainer>

      {open ? (
        <div className="border-t border-white/10 bg-[rgba(19,19,19,0.96)] md:hidden">
          <SharedContainer as="div" className="flex flex-col gap-4 py-6">
            {navItems.map((item) => (
              <a
                className="font-headline text-sm uppercase tracking-[0.16em] text-white"
                href={item.href}
                key={item.label}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <SharedButton href="/#contact" className="mt-2 w-full justify-center">
              Contact
            </SharedButton>
          </SharedContainer>
        </div>
      ) : null}
    </nav>
  );
}
