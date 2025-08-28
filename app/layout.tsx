import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navigation from "./components/navigation";
import { ThemeProvider } from "./components/theme-provider";
import ThemeToggle from "./components/theme-toggle";
import { AuthProvider } from "./context/auth-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alx-Polly - Interactive Polling App",
  description: "Create and participate in polls with real-time results",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider>
          <AuthProvider>
            <div className="flex flex-col min-h-screen">
              <header>
                <Navigation />
                <div className="absolute top-4 right-4">
                  <ThemeToggle />
                </div>
              </header>
              <main className="flex-grow">
                {children}
              </main>
              <footer className="py-6 bg-gray-100 dark:bg-gray-800">
                <div className="container mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
                  <p>© {new Date().getFullYear()} Alx-Polly. All rights reserved.</p>
                </div>
              </footer>
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
