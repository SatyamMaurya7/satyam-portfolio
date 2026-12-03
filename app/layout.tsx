
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Satyam Maurya | Developer Portfolio",
  description:
    "Portfolio of Satyam Maurya, Computer Science graduate specializing in full-stack development, AI and machine learning.",
  keywords: [
    "Satyam Maurya",
    "Software Developer",
    "Full Stack Developer",
    "AI ML",
    "Next.js",
    "Portfolio",
  ],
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
