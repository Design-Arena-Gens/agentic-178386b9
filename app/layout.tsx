import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spider-Man: Web of Shadows",
  description: "Open-world Spider-Man game UI/UX",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-spidey-dark text-white font-hero">
        {children}
      </body>
    </html>
  );
}
