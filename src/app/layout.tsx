import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ChatWidgetSlot } from "@/components/layout/ChatWidgetSlot";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yash Chauhan | Full Stack Developer & B.Tech CSE (Data Science)",
  description:
    "Personal portfolio of Yash Chauhan — B.Tech CSE (Data Science) student, Full Stack Developer specializing in Next.js, React, Spring Boot, Node.js, and ML solutions.",
  authors: [{ name: "Yash Chauhan" }],
  keywords: [
    "Yash Chauhan",
    "Portfolio",
    "Full Stack Developer",
    "Data Science",
    "Next.js",
    "React",
    "Spring Boot",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-accent/20 selection:text-accent-hover">
        {children}

        {/* Floating AI Chat Widget container slot (currently placeholder) */}
        <ChatWidgetSlot />
      </body>
    </html>
  );
}

