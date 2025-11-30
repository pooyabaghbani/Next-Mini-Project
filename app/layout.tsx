import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Toggle from "@/components/Toggle";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://test.com"),
  title: "Aawiz mini project",
  description: "This a mini project for Aawiz to test my knowledge of frontend",
  authors: { name: "Pooya Baghbani", url: "https://github.com/pooyabaghbani" },
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://test.com",
    title: "Aawiz mini project",
    description:
      "This a mini project for Aawiz to test my knowledge of frontend",
    siteName: "Aawiz mini project",
    images: [{ url: "https://test.com/og.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-dvh transition-colors duration-300 bg-bg-light dark:bg-bg-dark`}
      >
        <ThemeProvider attribute="class">
          <header className="h-22 bg-components-light dark:bg-components-dark dark:text-white flex items-center justify-between absolute right-0 left-0">
            <ul className="flex h-full items-center gap-4 pl-4">
              <li>
                <Link href="/">Form</Link>
              </li>
              <li>
                <Link href="dashboard">Dashboard</Link>
              </li>
              <li>
                <Link href="components">UI Components</Link>
              </li>
            </ul>
            {/* implement dark mode */}
            <div className="pr-4">
              <Toggle />
            </div>
          </header>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
