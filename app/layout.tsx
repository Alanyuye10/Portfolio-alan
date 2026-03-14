import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alan Yuye | MERN Stack Developer",
  description: "Portfolio of Alan Yuye - B.Tech CSE graduate, MERN Stack Developer specializing in web development, React, and full-stack applications.",
  keywords: ["Alan Yuye", "MERN Stack", "Web Developer", "React", "Full Stack Developer", "Kerala"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}