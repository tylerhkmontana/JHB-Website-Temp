"use client";

import Link from "next/link";
import { useState } from "react";
import { ContactIcon } from "@/components/contact-icon";
import { MenuOverlay } from "@/components/menu-overlay";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between px-4 py-3 md:grid md:grid-cols-3 md:px-5">
        <button
          className="focus-ring w-fit justify-self-start rounded-full bg-zinc-100 px-4 py-2 text-sm leading-none transition hover:bg-zinc-200"
          onClick={() => setMenuOpen(true)}
          type="button"
        >
          Menu
        </button>
        <Link
          className="focus-ring text-right text-sm font-medium uppercase tracking-[0.24em] text-zinc-700 md:justify-self-center md:text-center"
          href="/"
        >
          jhb web studio
        </Link>
        <div className="hidden justify-self-end md:block">
          <ContactIcon />
        </div>
      </header>
      <ContactIcon className="fixed bottom-4 right-4 z-30 md:hidden" />
      <MenuOverlay onClose={() => setMenuOpen(false)} open={menuOpen} />
    </>
  );
}
