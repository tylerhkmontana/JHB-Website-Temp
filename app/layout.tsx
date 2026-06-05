import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "JHB | Workflow-Focused Web, App, and Automation Studio",
    template: "%s | JHB"
  },
  description:
    "JHB is a New York-based small development studio building websites, apps, and workflow automation for small businesses that want to reduce manual work and improve customer experience.",
  openGraph: {
    title: "JHB | Workflow-Focused Web, App, and Automation Studio",
    description:
      "New York-based web, app, and workflow automation for small businesses.",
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
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
