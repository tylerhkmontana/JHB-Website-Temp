"use client";

import { useContactModal } from "@/components/contact-modal";

type ContactIconProps = {
  className?: string;
  inverted?: boolean;
  onClick?: () => void;
};

export function ContactIcon({
  className = "",
  inverted = false,
  onClick
}: ContactIconProps) {
  const { openContactModal } = useContactModal();

  return (
    <button
      aria-label="Contact JHB"
      className={`focus-ring grid size-10 place-items-center rounded-full text-sm transition ${
        inverted
          ? "bg-white/15 text-white hover:bg-white/25"
          : "bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
      } ${className}`}
      onClick={() => {
        openContactModal();
        onClick?.();
      }}
      type="button"
    >
      <span aria-hidden="true">@</span>
    </button>
  );
}
