import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JDA — Jeunes Développeurs Africains",
  description:
    "La plateforme panafricaine des talents, de l’innovation et de l’impact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
