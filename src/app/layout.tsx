import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mindful Scriptography",
  description:
    "Technology consulting grounded in mindfulness and human-first principles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <header className="fixed top-0 w-full z-10">
          <nav className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
            <a
              href="/"
              className="text-sm font-medium tracking-wide text-foreground/80 hover:text-foreground transition-colors"
            >
              Home
            </a>
          </nav>
        </header>
        <main>{children}</main>
        <SpeedInsights />
        <footer className="fixed bottom-0 w-full">
          <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-center">
            <p className="text-xs tracking-wide text-foreground/40">
              &copy; {new Date().getFullYear()} Mindful Scriptography
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
