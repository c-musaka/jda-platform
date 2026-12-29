"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const links = [
  { href: "/#accueil", label: "Accueil" },
  { href: "/#talents", label: "Talents" },
  { href: "/#projets", label: "Projets" },
  { href: "/#evenements", label: "Événements" },
  { href: "/#communaute", label: "Communauté" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          aria-label="JDA, accueil"
          className="group inline-flex shrink-0 items-center"
          href="/#accueil"
          onClick={closeMenu}
        >
          <Image
            alt="JDA — Jeunes Développeurs Africains"
            className="h-[58px] w-[72px] object-contain transition group-hover:scale-[1.03] sm:h-[66px] sm:w-[82px]"
            height={620}
            priority
            src="/images/logo-jda-cropped.webp"
            width={760}
          />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            className="rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            href="/connexion"
          >
            Connexion
          </Link>
          <Link
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            href="/inscription"
          >
            Rejoindre JDA
          </Link>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          className="grid size-11 place-items-center rounded-xl border border-slate-200 text-slate-800 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span className="sr-only">{menuOpen ? "Fermer" : "Menu"}</span>
          <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
            <span
              className={`h-0.5 w-full rounded bg-current transition ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-full rounded bg-current transition ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-full rounded bg-current transition ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <nav
        aria-label="Navigation mobile"
        className="border-t border-slate-100 bg-white px-5 pb-5 pt-3 shadow-lg lg:hidden"
        hidden={!menuOpen}
        id="mobile-navigation"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                className="block rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
                href={link.href}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              className="block rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
              href="/connexion"
              onClick={closeMenu}
            >
              Connexion
            </Link>
          </li>
          <li className="pt-2">
            <Link
              className="block rounded-xl bg-emerald-600 px-4 py-3 text-center font-bold text-white hover:bg-emerald-700"
              href="/inscription"
              onClick={closeMenu}
            >
              Rejoindre JDA
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
