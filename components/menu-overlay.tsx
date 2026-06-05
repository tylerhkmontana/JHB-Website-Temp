"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ContactIcon } from "@/components/contact-icon";
import { ProjectPills } from "@/components/project-pills";
import { ProjectVisual } from "@/components/project-visual";
import { contactEmail, externalFormUrl, projects } from "@/lib/projects";

type MenuOverlayProps = {
  open: boolean;
  onClose: () => void;
};

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: `mailto:${contactEmail}` }
];

const workflowCards = [
  "Booking systems",
  "Order workflows",
  "Customer dashboards",
  "Internal tools",
  "Integrations"
];

export function MenuOverlay({ open, onClose }: MenuOverlayProps) {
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

  if (!open) {
    return null;
  }

  const previewProject = projects[0];

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex min-h-dvh flex-col bg-white text-zinc-950"
      role="dialog"
    >
      <header className="grid grid-cols-3 items-center px-4 py-3 md:px-5">
        <button
          className="focus-ring justify-self-start rounded-full bg-zinc-100 px-4 py-2 text-sm leading-none transition hover:bg-zinc-200"
          onClick={onClose}
          type="button"
        >
          Close x
        </button>
        <Link
          className="focus-ring justify-self-center text-xl font-semibold tracking-tight"
          href="/"
          onClick={onClose}
        >
          JHB
        </Link>
        <div className="justify-self-end">
          <ContactIcon />
        </div>
      </header>

      <div className="grid flex-1 grid-rows-[auto_1fr_auto] gap-8 px-4 pb-4 pt-8 md:grid-cols-[280px_minmax(360px,604px)_280px] md:grid-rows-1 md:items-center md:gap-8 md:px-5 md:pb-14">
        <aside className="order-2 md:order-1 md:self-center">
          <nav aria-label="Main menu" className="mb-10 flex flex-col items-start">
            {navItems.map((item) => (
              <Link
                className="focus-ring font-display text-3xl leading-tight text-zinc-950 transition hover:text-zinc-500 md:text-2xl"
                href={item.href}
                key={item.label}
                onClick={onClose}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <p className="mb-3 text-sm text-zinc-500">Case Studies</p>
            <ProjectPills mobileDirect projects={projects} />
          </div>
        </aside>

        <div className="order-1 md:order-2">
          <ProjectVisual
            className="h-[333px] w-full md:h-[78vh]"
            project={previewProject}
          />
        </div>

        <aside className="order-3 flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
          <a
            className="focus-ring min-w-[224px] rounded-[8px] bg-zinc-100 p-4 transition hover:bg-zinc-200 md:min-w-0"
            href={externalFormUrl}
          >
            <p className="mb-4 text-sm">Start a project</p>
            <p className="text-sm leading-snug text-zinc-600">
              Have a workflow still running on spreadsheets, calls, or manual
              follow-ups?
            </p>
          </a>
          {workflowCards.map((card) => (
            <div
              className="min-w-[184px] rounded-[8px] bg-zinc-100 p-4 text-sm text-zinc-700 md:min-w-0"
              key={card}
            >
              {card}
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
