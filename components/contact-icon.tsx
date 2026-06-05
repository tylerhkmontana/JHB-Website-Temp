import { contactEmail } from "@/lib/projects";

export function ContactIcon({ inverted = false }: { inverted?: boolean }) {
  return (
    <a
      aria-label="Email JHB"
      className={`focus-ring grid size-10 place-items-center rounded-full text-sm transition ${
        inverted
          ? "bg-white/15 text-white hover:bg-white/25"
          : "bg-zinc-100 text-zinc-950 hover:bg-zinc-200"
      }`}
      href={`mailto:${contactEmail}`}
    >
      <span aria-hidden="true">@</span>
    </a>
  );
}
