"use client";

import Link from "next/link";
import { useState } from "react";
import { ContactIcon } from "@/components/contact-icon";
import { MenuOverlay } from "@/components/menu-overlay";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="grid grid-cols-3 items-center px-4 py-3 md:px-5">
        <button
          className="focus-ring justify-self-start rounded-full bg-zinc-100 px-4 py-2 text-sm leading-none transition hover:bg-zinc-200"
          onClick={() => setMenuOpen(true)}
          type="button"
        >
          Menu
        </button>
        <Link
          className="focus-ring justify-self-center text-xl font-semibold tracking-tight"
          href="/"
        >
          JHB
        </Link>
        <div className="justify-self-end">
          <ContactIcon />
        </div>
      </header>
      <MenuOverlay onClose={() => setMenuOpen(false)} open={menuOpen} />
    </>
  );
}
