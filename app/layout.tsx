import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/app/_components/landing/Navbar";
import { AccentProvider } from "@/components/accent-provider";


const tajawal = Tajawal({
  variable: "--font-tajawal",
  weight: ["400", "500", "700"],
  subsets: ["arabic"],
  display: "swap",
});




export const metadata: Metadata = {
  title: "Yaqin Platform - منصة يقين",
  description: "A holistic wellness platform combining therapy with spiritual practices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${tajawal.variable} antialiased font-sans bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AccentProvider>
            {children}
          </AccentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
