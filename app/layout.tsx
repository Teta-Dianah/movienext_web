import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MovieNext - Discover Movies",
  description: "Browse and discover movies using TMDB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
