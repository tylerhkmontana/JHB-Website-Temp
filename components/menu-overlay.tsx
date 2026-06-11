"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ContactIcon } from "@/components/contact-icon";
import { ProjectPills } from "@/components/project-pills";
import { externalFormUrl, projects } from "@/lib/projects";

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" }
];

const workflowCards = [
  "Booking systems",
  "Order workflows",
  "Customer dashboards",
  "Internal tools",
  "Integrations"
];

const MENU_EXIT_DURATION_MS = 650;

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(open);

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
      <header className="menu-overlay-header grid grid-cols-3 items-center px-4 py-3 md:px-5">
        <button
          className="focus-ring justify-self-start rounded-full bg-zinc-100 px-4 py-2 text-sm leading-none transition hover:bg-zinc-200"
          onClick={onClose}
          type="button"
        >
          Close x
        </button>
        <Link
          className="focus-ring justify-self-center text-sm font-medium uppercase tracking-[0.24em] text-zinc-700"
          href="/"
          onClick={onClose}
        >
          jhb web studio
        </Link>
        <div className="justify-self-end">
          <ContactIcon />
        </div>
      </header>

      <div className="menu-overlay-body grid flex-1 grid-rows-[auto_auto_1fr] gap-8 px-4 pb-4 pt-8 md:grid-cols-[280px_280px] md:grid-rows-1 md:items-center md:justify-between md:gap-8 md:px-5 md:pb-14">
        <aside className="order-2 md:order-1 md:self-center">
          <nav aria-label="Main menu" className="mb-10 flex flex-col items-start">
            {navItems.map((item, index) => (
              <Link
                className="menu-overlay-item focus-ring font-display text-3xl leading-tight text-zinc-950 transition hover:text-zinc-500 md:text-2xl"
                href={item.href}
                key={item.label}
                onClick={onClose}
                style={{ transitionDelay: `${160 + index * 90}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div
            className="menu-overlay-case-studies hidden md:block"
            style={{ transitionDelay: "520ms" }}
          >
            <p className="mb-3 text-sm text-zinc-500">Case Studies</p>
            <ProjectPills mobileDirect projects={projects} />
          </div>
        </aside>

        <aside className="order-1 flex gap-2 overflow-x-auto pb-2 md:order-2 md:w-[280px] md:flex-col md:self-center md:overflow-visible md:pb-0">
          <a
            className="menu-overlay-card focus-ring min-w-[224px] rounded-[8px] bg-zinc-100 p-4 transition hover:bg-zinc-200 md:min-w-0"
            href={externalFormUrl}
            style={{ transitionDelay: "300ms" }}
          >
            <p className="mb-4 text-sm">Start a project</p>
            <p className="text-sm leading-snug text-zinc-600">
              Have a workflow still running on spreadsheets, calls, or manual
              follow-ups?
            </p>
          </a>
          {workflowCards.map((card, index) => (
            <div
              className="menu-overlay-card min-w-[184px] rounded-[8px] bg-zinc-100 p-4 text-sm text-zinc-700 md:min-w-0"
              key={card}
              style={{ transitionDelay: `${390 + index * 80}ms` }}
            >
              {card}
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
