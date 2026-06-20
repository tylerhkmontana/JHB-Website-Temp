"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ContactIcon } from "@/components/contact-icon";
import { useContactModal } from "@/components/contact-modal";
import { ProjectPills } from "@/components/project-pills";
import { projects } from "@/lib/projects";

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact", opensContact: true }
];

const MENU_EXIT_DURATION_MS = 650;

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);
  const { openContactModal } = useContactModal();

  useEffect(() => {
    if (open) {
      setMounted(true);
      setVisible(false);

      const frameId = window.requestAnimationFrame(() => {
        setVisible(true);
      });

      return () => window.cancelAnimationFrame(frameId);
    }

    setVisible(false);

    const timeoutId = window.setTimeout(() => {
      setMounted(false);
    }, MENU_EXIT_DURATION_MS);

    return () => window.clearTimeout(timeoutId);
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose, open]);

  if (!mounted) {
    return null;
  }

  return (
    <div
      aria-modal="true"
      className="menu-overlay fixed inset-0 z-50 flex min-h-dvh flex-col bg-white text-zinc-950"
      data-state={visible ? "open" : "closed"}
      role="dialog"
    >
      <header className="menu-overlay-header flex items-center justify-between px-4 py-3 md:grid md:grid-cols-3 md:px-5">
        <button
          className="focus-ring w-fit justify-self-start rounded-full bg-zinc-100 px-4 py-2 text-sm leading-none transition hover:bg-zinc-200"
          onClick={onClose}
          type="button"
        >
          Close x
        </button>
        <Link
          className="focus-ring text-right text-sm font-medium uppercase tracking-[0.24em] text-zinc-700 md:justify-self-center md:text-center"
          href="/"
          onClick={onClose}
        >
          jhb web studio
        </Link>
        <div className="hidden justify-self-end md:block">
          <ContactIcon onClick={onClose} />
        </div>
      </header>

      <ContactIcon
        className="menu-overlay-contact fixed bottom-4 right-4 z-[60] md:hidden"
        onClick={onClose}
      />

      <div className="menu-overlay-body flex flex-1 items-center justify-center px-4 py-20 md:px-5">
        <div className="menu-overlay-nav-container grid w-full max-w-3xl gap-10 md:grid-cols-2 md:items-center md:gap-12">
          <nav
            aria-label="Main menu"
            className="flex flex-col items-center md:items-end"
          >
            {navItems.map((item, index) =>
              item.opensContact ? (
                <button
                  className="menu-overlay-item focus-ring font-display text-4xl leading-tight text-zinc-950 transition hover:text-zinc-500 md:text-5xl"
                  key={item.label}
                  onClick={() => {
                    openContactModal();
                    onClose();
                  }}
                  style={{ transitionDelay: `${160 + index * 90}ms` }}
                  type="button"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  className="menu-overlay-item focus-ring font-display text-4xl leading-tight text-zinc-950 transition hover:text-zinc-500 md:text-5xl"
                  href={item.href}
                  key={item.label}
                  onClick={onClose}
                  style={{ transitionDelay: `${160 + index * 90}ms` }}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div
            className="menu-overlay-case-studies flex flex-col items-center md:items-start"
            style={{ transitionDelay: "520ms" }}
          >
            <p className="mb-3 text-sm text-zinc-500">Case Studies</p>
            <ProjectPills mobileDirect projects={projects} />
          </div>
        </div>
      </div>
    </div>
  );
}
