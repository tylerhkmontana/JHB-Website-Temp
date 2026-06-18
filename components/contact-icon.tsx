import Link from "next/link";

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
  return (
    <Link
      aria-label="Contact JHB"
      className={`focus-ring grid size-10 place-items-center rounded-full text-sm transition ${
        inverted
          ? "bg-white/15 text-white hover:bg-white/25"
          : "bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
      } ${className}`}
      href="/contact"
      onClick={onClick}
    >
      <span aria-hidden="true">@</span>
    </Link>
  );
}
