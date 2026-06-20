"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const projectTypes = [
  "Website",
  "Web app",
  "Booking flow",
  "Ordering system",
  "Internal tool",
  "Automation",
  "Other"
];

type ContactModalContextValue = {
  openContactModal: () => void;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(null);

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openContactModal = useCallback(() => {
    setOpen(true);
  }, []);

  const closeContactModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeContactModal();
      }
    }

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeContactModal, open]);

  const value = useMemo(
    () => ({
      openContactModal
    }),
    [openContactModal]
  );

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <ContactModal onClose={closeContactModal} open={open} />
    </ContactModalContext.Provider>
  );
}

export function useContactModal() {
  const context = useContext(ContactModalContext);

  if (!context) {
    throw new Error("useContactModal must be used inside ContactModalProvider");
  }

  return context;
}

export function ContactModalTrigger({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openContactModal } = useContactModal();

  return (
    <button className={className} onClick={openContactModal} type="button">
      {children}
    </button>
  );
}

function ContactModal({
  onClose,
  open
}: {
  onClose: () => void;
  open: boolean;
}) {
  if (!open) {
    return null;
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-[100] flex min-h-dvh items-center justify-center bg-zinc-950/30 p-3 text-zinc-950 backdrop-blur-md md:p-6"
      role="dialog"
    >
      <button
        aria-label="Close contact form"
        className="absolute inset-0 cursor-default"
        onClick={onClose}
        type="button"
      />

      <div className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-4xl overflow-y-auto rounded-[8px] shadow-2xl md:max-h-[calc(100dvh-3rem)]">
        <button
          aria-label="Close contact form"
          className="focus-ring absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full border border-zinc-200 bg-white text-xl leading-none transition hover:bg-zinc-100"
          onClick={onClose}
          type="button"
        >
          x
        </button>
        <ContactForm />
      </div>
    </div>
  );
}

function ContactForm() {
  return (
    <div className="rounded-[8px] border border-zinc-200 bg-zinc-50 p-5 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-zinc-600">Name</span>
          <input
            className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
            placeholder="Your name"
            type="text"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm text-zinc-600">Email</span>
          <input
            className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
            placeholder="name@company.com"
            type="email"
          />
        </label>

        <label className="block">
          <span className="mb-2 block text-sm text-zinc-600">Project type</span>
          <select className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950">
            <option value="">Select one</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm text-zinc-600">Timeline</span>
          <input
            className="w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-950"
            placeholder="This month, next quarter, flexible"
            type="text"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm text-zinc-600">
          What needs to change?
        </span>
        <textarea
          className="min-h-[220px] w-full rounded-[8px] border border-zinc-200 bg-white px-4 py-3 text-sm leading-relaxed text-zinc-950 outline-none transition focus:border-zinc-950"
          placeholder="Describe the current workflow, the pain points, and what a better version should do."
        />
      </label>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-zinc-500">Form submission is not wired yet.</p>
        <button
          className="rounded-full bg-zinc-950 px-5 py-3 text-sm text-white transition hover:bg-zinc-700"
          type="button"
        >
          Send inquiry
        </button>
      </div>
    </div>
  );
}
