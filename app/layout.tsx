import type { Metadata } from "next";
import { ContactModalProvider } from "@/components/contact-modal";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "JHB | Workflow-Focused Web, App, and Automation Studio",
    template: "%s | JHB"
  },
  description:
    "JHB is a New York-based development studio building custom websites and web apps for brands, services, and local businesses.",
  openGraph: {
    title: "JHB | Workflow-Focused Web, App, and Automation Studio",
    description:
      "New York-based web, app, and workflow automation for local businesses and growing teams.",
    siteName: "JHB",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <ContactModalProvider>
          {children}
          <footer className="px-4 py-4 text-center text-[10px] uppercase tracking-[0.12em] text-zinc-400">
            &copy;2026 JHB WEB STUDIO
          </footer>
        </ContactModalProvider>
      </body>
    </html>
  );
}
