"use client";

import Link from "next/link";
import { List, MagnifyingGlass, ShoppingBag, X } from "@phosphor-icons/react";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-30 pt-4">
        <nav className="container-x flex h-16 items-center justify-between rounded-full border border-white/14 bg-[#07100c]/72 px-3 pl-4 text-white shadow-[0_18px_70px_rgba(0,0,0,0.24)] backdrop-blur-2xl">
          <Link href="/" aria-label="Verdant home">
            <BrandMark compact />
          </Link>
          <div className="hidden items-center gap-1 rounded-full bg-white/8 p-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-white/78 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden size-10 place-items-center rounded-full bg-white/10 text-white/85 hover:text-white md:grid"
              aria-label="Search products"
            >
              <MagnifyingGlass size={17} weight="light" />
            </button>
            <ThemeToggle />
            <Link
              href="/shop"
              className="grid size-10 place-items-center rounded-full bg-white text-[#101511] active:scale-[0.96]"
              aria-label="Open shopping bag"
            >
              <ShoppingBag size={17} weight="light" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-10 place-items-center rounded-full bg-white/10 text-white md:hidden"
              aria-label="Open menu"
            >
              <List size={19} weight="light" />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-[#07100c]/90 text-white backdrop-blur-3xl transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <BrandMark />
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center rounded-full bg-white/10"
            aria-label="Close menu"
          >
            <X size={20} weight="light" />
          </button>
        </div>
        <div className="container-x mt-20 grid gap-5">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-white/12 pb-5 text-5xl font-medium tracking-[-0.06em] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 70 + 80}ms` }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
