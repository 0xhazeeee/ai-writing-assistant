import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CopyForge",
  description: "AI-powered content generator",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}