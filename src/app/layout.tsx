import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LeadSathi AI — Workspace",
  description: "A focused workspace for managing leads and sales activity.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>;
}
