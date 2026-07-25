"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { FaBars, FaPhone, FaTimes } from "react-icons/fa";

import { NAP } from "lib/nap";

const navItems = [
  { href: "/yphresies", label: "Υπηρεσίες" },
  { href: "/#partners", label: "Συνεργάτες" },
  { href: "/#why", label: "Γιατί εμάς" },
  { href: "/#gallery", label: "Φωτογραφίες" },
  { href: "/epikoinonia", label: "Επικοινωνία" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    function onResize() {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        setOpen(false);
      }
    }

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <Link href="/" className="min-w-0 shrink text-base font-bold tracking-tight text-navy-900 sm:text-lg">
          <span className="block truncate">{NAP.brand}</span>
        </Link>

        <nav aria-label="Κύρια πλοήγηση" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-2.5 py-2 text-sm font-medium text-navy-700 transition hover:bg-navy-50 hover:text-navy-900 xl:px-3"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={NAP.phoneHref}
            className="hidden items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 lg:inline-flex"
          >
            <FaPhone className="h-4 w-4" aria-hidden />
            {NAP.phoneDisplay}
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy-200 text-navy-900 transition hover:bg-navy-50 lg:hidden"
            aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <FaTimes className="h-5 w-5" aria-hidden /> : <FaBars className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      <div id={menuId} className={`border-t border-navy-100 bg-white lg:hidden ${open ? "block" : "hidden"}`}>
        <nav aria-label="Μενού κινητού" className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-navy-800 transition hover:bg-navy-50"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
