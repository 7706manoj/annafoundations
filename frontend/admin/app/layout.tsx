
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ANNA FOUNDATIONS | Admin Portal",
  description: "ANNA FOUNDATIONS administration portal",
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
