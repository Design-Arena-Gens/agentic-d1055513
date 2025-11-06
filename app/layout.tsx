import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Company AI Assistant",
  description: "Smart departmental AI assistant with task tracking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
