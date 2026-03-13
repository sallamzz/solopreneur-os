import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solopreneur OS",
  description: "AI-powered portal for solopreneurs",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
