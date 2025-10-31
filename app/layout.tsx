import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hipoteca Smart - Asesoramiento Integral de Hipotecas",
  description: "Asesoramiento y gestión integral de hipotecas. Te ayudamos a conseguir las mejores condiciones para tu hipoteca.",
  authors: [{ name: "Néstor Jiménez" }],
  keywords: ["hipoteca", "asesoramiento hipotecario", "gestión de hipotecas", "mejor hipoteca"],
  openGraph: {
    title: "Hipoteca Smart - Asesoramiento Integral de Hipotecas",
    description: "Asesoramiento y gestión integral de hipotecas. Te ayudamos a conseguir las mejores condiciones para tu hipoteca.",
    type: "website",
  },
  other: {
    "date": "2025-10-15",
    "author": "Néstor Jiménez",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
