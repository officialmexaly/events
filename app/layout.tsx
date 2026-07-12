import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Event Management Platform",
  description: "Gatherly — discover, book, and manage events.",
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
