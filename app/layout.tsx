import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "ADEX — Agents generated from intent",
  description:
    "Describe the workflow. The system builds the agent. ADEX generates fully custom AI workers from natural-language instruction.",
  metadataBase: new URL("https://adex.system"),
  openGraph: {
    title: "ADEX",
    description: "Describe the workflow. The system builds the agent.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased bg-ink-0 text-text-primary">
        {children}
      </body>
    </html>
  );
}
